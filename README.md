# Arcadium Client (Demo UI)

A minimal, static demo UI for Arcadium.

## What it does
- Shows the **OpsMeeting Machine** skill (loaded from `Arcadium-Services` repo)
- Lets you paste **Goal** + **Meeting notes**
- Calls the **OpsMeeting Agent** API (`/generate`) and displays the structured output

## Configure
Edit `config.js`:
- `API_BASE` → where your opsmeeting-agent service is hosted (e.g. `https://YOUR_DOMAIN`)
- `SKILL_URL` → raw GitHub URL for the skill markdown

## Run locally
Any static server works:

```bash
python3 -m http.server 5173
# then open http://localhost:5173
```

Or use `npx serve`:
```bash
npx serve .
```

## Deploy
- GitHub Pages (Settings → Pages → deploy from branch)
- Vercel static
- Netlify

