# Arcadium Client (Next.js + TypeScript)

Minimal demo UI for Arcadium.

## What it does
- Loads and displays the **OpsMeeting Machine** skill (from Arcadium-Services)
- Lets you paste a **Goal** + **Meeting notes**
- Calls the **OpsMeeting Agent** API (`POST /generate`) and shows the structured execution plan

## Setup

```bash
npm i
cp .env.example .env.local
npm run dev
```

Open: http://localhost:3000

## Config
Edit `.env.local`:
- `NEXT_PUBLIC_API_BASE` → where your opsmeeting-agent service is hosted
- `NEXT_PUBLIC_SKILL_URL` → raw GitHub URL to the skill markdown

## Deploy
- Vercel (recommended)
- Netlify

