import httpx
from config import GITHUB_TOKEN

HEADERS = {
    "Authorization": f"Bearer {GITHUB_TOKEN}",
    "Accept": "application/vnd.github.v3+json",
}

def parse_pr_url(pr_url: str) -> tuple[str, str, int]:
    parts = pr_url.rstrip("/").split("/")
    owner = parts[-4]
    repo = parts[-3]
    pr_number = int(parts[-1])
    return owner, repo, pr_number

def get_pr_details(owner: str, repo: str, pr_number: int) -> dict:
    url = f"https://api.github.com/repos/{owner}/{repo}/pulls/{pr_number}"
    response = httpx.get(url, headers=HEADERS)
    response.raise_for_status()
    data = response.json()
    return {
        "title": data["title"],
        "description": data.get("body", "No description provided"),
        "author": data["user"]["login"],
        "base_branch": data["base"]["ref"],
        "head_branch": data["head"]["ref"],
        "changed_files": data["changed_files"],
        "additions": data["additions"],
        "deletions": data["deletions"],
    }

def get_pr_diff(owner: str, repo: str, pr_number: int) -> str:
    url = f"https://api.github.com/repos/{owner}/{repo}/pulls/{pr_number}/files"
    response = httpx.get(url, headers=HEADERS)
    response.raise_for_status()
    files = response.json()

    diff_text = ""
    for file in files:
        filename = file["filename"]
        status = file["status"]
        patch = file.get("patch", "Binary file or too large to display")
        diff_text += f"\n\n### File: {filename} ({status})\n```\n{patch}\n```"

    return diff_text.strip()