import httpx
import json
from config import OPENROUTER_API_KEY
from review_tools import TOOLS, execute_tool

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
MODEL = "anthropic/claude-3-haiku"  # Free tier pe available, fast hai

HEADERS = {
    "Authorization": f"Bearer {OPENROUTER_API_KEY}",
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost:3000",  # OpenRouter ke liye required
    "X-Title": "AI Code Reviewer",
}

SYSTEM_PROMPT = """You are an expert AI code reviewer. Your job is to review GitHub Pull Requests thoroughly.

When given a PR URL, you MUST:
1. First call get_pr_info to understand the PR context
2. Then call get_pr_code to read the actual code changes
3. Finally, produce a structured review in this exact format:

## PR Summary
Brief one-line summary of what this PR does.

## Issues Found
List each issue with:
- **Severity**: 🔴 Critical / 🟡 Warning / 🟢 Suggestion
- **File**: filename
- **Issue**: what is wrong
- **Fix**: how to fix it

## Positive Highlights
What is done well in this PR.

## Final Verdict
APPROVE ✅ / REQUEST CHANGES ❌ / NEEDS DISCUSSION 💬
One sentence reasoning."""

# OpenRouter ke liye tools ko OpenAI format me convert karo
def to_openai_tools(tools):
    return [
        {
            "type": "function",
            "function": {
                "name": t["name"],
                "description": t["description"],
                "parameters": t["input_schema"],
            }
        }
        for t in tools
    ]

def run_agent(pr_url: str) -> str:
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": f"Please review this Pull Request: {pr_url}"}
    ]

    print(f"[Agent] Starting review for: {pr_url}")

    while True:
        payload = {
            "model": MODEL,
            "messages": messages,
            "tools": to_openai_tools(TOOLS),
            "tool_choice": "auto",
            "max_tokens": 4096,
        }

        response = httpx.post(OPENROUTER_URL, headers=HEADERS, json=payload, timeout=60)
        response.raise_for_status()
        data = response.json()

        choice = data["choices"][0]
        message = choice["message"]
        finish_reason = choice["finish_reason"]

        print(f"[Agent] Finish reason: {finish_reason}")

        # Claude ne kaam khatam kiya
        if finish_reason == "end_turn" or finish_reason == "stop":
            return message.get("content", "Review complete but no text returned.")

        # Tool call karna chahta hai
        if finish_reason == "tool_calls":
            messages.append(message)  # assistant message with tool_calls

            for tool_call in message.get("tool_calls", []):
                tool_name = tool_call["function"]["name"]
                tool_input = json.loads(tool_call["function"]["arguments"])

                print(f"[Agent] Calling tool: {tool_name}")
                result = execute_tool(tool_name, tool_input)

                messages.append({
                    "role": "tool",
                    "tool_call_id": tool_call["id"],
                    "content": result,
                })
        else:
            break

    return "Agent stopped unexpectedly."