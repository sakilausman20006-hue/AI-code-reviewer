from github_tools import get_pr_details, get_pr_diff, parse_pr_url

TOOLS = [
    {
        "name": "get_pr_info",
        "description": (
            "Fetch the title, description, author, and stats of a GitHub Pull Request. "
            "Use this first to understand what the PR is about."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "pr_url": {
                    "type": "string",
                    "description": "Full GitHub PR URL, e.g. https://github.com/owner/repo/pull/42"
                }
            },
            "required": ["pr_url"]
        }
    },
    {
        "name": "get_pr_code",
        "description": (
            "Fetch the actual code diff (changes) from a GitHub Pull Request. "
            "Use this to read the code and identify bugs, issues, or improvements."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "pr_url": {
                    "type": "string",
                    "description": "Full GitHub PR URL"
                }
            },
            "required": ["pr_url"]
        }
    }
]

def execute_tool(tool_name: str, tool_input: dict) -> str:
    pr_url = tool_input["pr_url"]
    owner, repo, pr_number = parse_pr_url(pr_url)

    if tool_name == "get_pr_info":
        details = get_pr_details(owner, repo, pr_number)
        return (
            f"PR Title: {details['title']}\n"
            f"Author: {details['author']}\n"
            f"Description: {details['description']}\n"
            f"Base Branch: {details['base_branch']} <- {details['head_branch']}\n"
            f"Files Changed: {details['changed_files']}\n"
            f"Lines: +{details['additions']} / -{details['deletions']}"
        )

    elif tool_name == "get_pr_code":
        return get_pr_diff(owner, repo, pr_number)

    return f"Unknown tool: {tool_name}"