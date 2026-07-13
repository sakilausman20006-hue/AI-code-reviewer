import os
from dotenv import load_dotenv
from pathlib import Path

# Root folder mein .env dhundho
load_dotenv(Path(__file__).parent.parent / ".env")

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")

if not OPENROUTER_API_KEY:
    raise ValueError("OPENROUTER_API_KEY missing in .env file")
if not GITHUB_TOKEN:
    raise ValueError("GITHUB_TOKEN missing in .env file")