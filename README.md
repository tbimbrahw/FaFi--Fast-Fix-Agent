# FaFi (Fast Fix Agent)

Simple CLI tool to analyze logs + code with OpenRouter, then output:
- 3 guiding questions
- identified issue
- suggested fix

It also generates `bug_report.md` and can optionally create a GitLab merge request.

## Project Structure

- `src/main.js` - CLI entry point
- `src/agent.js` - OpenRouter AI integration
- `src/gitlab.js` - GitLab branch/commit/MR integration
- `src/utils.js` - file and output helpers

## Requirements

- Node.js 18+ (for built-in `fetch`)
- Git (for GitLab flow)

## Setup

1. Copy environment template:
   - Windows PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```
2. Set your environment variables (PowerShell example):
   ```powershell
   $env:OPENROUTER_API_KEY="your_openrouter_api_key"
   $env:GITLAB_TOKEN="your_gitlab_token"
   $env:GITLAB_PROJECT_ID="12345678"
   $env:GITLAB_BASE_URL="https://gitlab.com"   # optional
   $env:GITLAB_TARGET_BRANCH="main"            # optional
   ```

> GitLab variables are optional. If missing, GitLab automation is skipped.

## Usage

Run directly:

```powershell
node src/main.js fix <log_file> <code_file>
```

Or install as CLI command:

```powershell
npm link
fafi fix <log_file> <code_file>
```

Example:

```powershell
fafi fix .\server.log .\src\app.js
```

## What Happens

1. Reads the last 50 lines from `<log_file>`
2. Reads full `<code_file>`
3. Sends both to OpenRouter
4. Prints:
   - Questions
   - Issue
   - Fix
5. Writes `bug_report.md`
6. If GitLab vars are configured:
   - creates a branch
   - commits changes
   - pushes branch
   - creates merge request

## Deploy to Production (Go Live)

Deploy FaFi as a live website:

### Option 1: Render.com (Free tier)

1. Push your repo to GitHub.
2. Go to [render.com](https://render.com) and sign up.
3. **New → Web Service**.
4. Connect your GitHub repo.
5. Configure:
   - **Build Command:** (leave empty)
   - **Start Command:** `node server.js`
   - **Environment:** Add `OPENROUTER_API_KEY` with your key.
6. Deploy. You’ll get a URL like `https://fafi-xxx.onrender.com`.

### Option 2: Railway

1. Push to GitHub, then go to [railway.app](https://railway.app).
2. **New Project → Deploy from GitHub**.
3. Add `OPENROUTER_API_KEY` in Variables.
4. Railway detects `package.json` and uses `npm start`.

### Option 3: Fly.io

```bash
fly launch
fly secrets set OPENROUTER_API_KEY=your_key
fly deploy
```

### Production notes

- **Manual Upload** and **GitHub Integration** work when deployed.
- **Local Directory** works in the browser (folder selection).
- **File paths** (e.g. `.\test 1\log_file.log`) only work when running locally.

## Notes

- Keep API keys in environment variables only.
- Do not commit `.env`.
