# 🤖 AI Code Reviewer

An Agentic AI tool that automatically reviews GitHub Pull Requests — just paste a PR link and get a detailed code review in seconds.

---

## 🌟 What is this project?

Most AI tools just answer questions. This tool works like an **AI agent** — it thinks, plans, and takes actions on its own.

When you give it a GitHub PR link:
1. The agent **fetches the PR details** from GitHub automatically
2. The agent **reads the code changes** (what was added, removed, modified)
3. The AI **analyzes the code** and finds bugs, issues, and improvements
4. You get a **structured review** with severity levels

No manual copy-pasting. No prompting. Just paste the link and the agent does everything itself.

---

## ✨ Features

- 🔍 **Deep Code Analysis** — finds bugs, bad practices, and improvements
- 🔴🟡🟢 **Severity Tags** — Critical / Warning / Suggestion
- ✅❌💬 **Final Verdict** — Approve / Request Changes / Needs Discussion
- 🪐 **Animated Solar System UI** — beautiful space-themed interface
- ⚡ **Enter key support** — no need to click the button
- ↩️ **Reset button** — review another PR without refreshing

---

## 🛠️ Tech Stack

| Part | Technology |
|------|-----------|
| AI Agent | OpenRouter API (claude-3-haiku model) |
| Backend | Python + FastAPI |
| GitHub Data | GitHub REST API |
| Frontend | HTML + CSS + Vanilla JavaScript |
| Background | Animated Solar System using Canvas 2D |

---

## 💡 What is Agentic AI?

Normal AI: You ask → AI answers.

Agentic AI: You give a goal → AI **plans**, **uses tools**, and **completes the task** on its own.

In this project, the agent loop works like this:
User gives PR URL
↓
Agent calls get_pr_info tool → fetches title, author, stats
↓
Agent calls get_pr_code tool → fetches actual code diff
↓
Agent analyzes everything
↓
Structured review is returned

The AI decides on its own which tools to call and in what order — this is what makes it "agentic".

---

## 📦 How to run locally

### Step 1 — Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/ai-code-reviewer
cd ai-code-reviewer
```

### Step 2 — Install dependencies
```bash
pip install -r requirements.txt
```

### Step 3 — Add your API keys
Create a `.env` file in the root folder:

OPENROUTER_API_KEY=your_openrouter_key_here
GITHUB_TOKEN=your_github_token_here

### Step 4 — Start the backend
```bash
cd backend
uvicorn server:app --reload
```

### Step 5 — Open the frontend
Open `frontend/index.html` in your browser.

---

## 🔑 Where to get API Keys

| Key | Link | Cost |
|-----|------|------|
| OpenRouter API Key | [openrouter.ai/keys](https://openrouter.ai/keys) | Free tier available |
| GitHub Token | [github.com/settings/tokens](https://github.com/settings/tokens) | Free — give repo scope |

---

## 📁 Project Structure
ai-code-reviewer/
├── backend/
│   ├── agent.py          ← Agentic loop — main AI logic
│   ├── github_tools.py   ← GitHub API calls
│   ├── review_tools.py   ← Tool definitions for the agent
│   ├── server.py         ← FastAPI server
│   └── config.py         ← Environment variables
├── frontend/
│   ├── index.html        ← Main UI
│   ├── style.css         ← Styling
│   └── app.js            ← Solar system + review logic
├── .env.example
├── requirements.txt
└── README.md
---

## 🚀 How to use

1. Start the backend server
2. Open `frontend/index.html` in browser
3. Click **Let's Get Started**
4. Paste any GitHub PR URL like: https://github.com/facebook/react/pull/31960
5. Press **Enter** or click **Review PR**
6. Wait a few seconds — your review is ready!

---

## 🙋 Made by

**Almaas** — building real-world AI projects 🚀

⭐ Star this repo if you found it useful!