# Drunk Pirate — Brainrot Party Game

A tiny static website. No database, no login, no backend, no build step.

## Run locally

Because the site loads `data/cards.json` with `fetch`, open it through a local web server rather than double-clicking `index.html`.

If Python is installed:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Add or edit cards

Open `data/cards.json` and add another object to the array:

```json
{
  "id": "033",
  "category": "CHALLENGE",
  "content": "Your new prompt goes here.",
  "subtitle": "Optional supporting line.",
  "emoji": "🤡",
  "memeCaption": "CERTIFIED CHAOS"
}
```

Allowed categories: `CHALLENGE`, `QUESTION`, `VOTE`, `BRAINROT`.

Keep every `id` unique and use valid JSON (double quotes, commas between objects). The image-like visual currently uses emoji and meme-style typography so the project works immediately without downloading copyrighted meme images. You can add original/licensed images later.

## Deploy to Vercel

1. Create a GitHub repository named `drunk-pirate`.
2. Upload all files and folders from this project to the repository root (not the ZIP file itself).
3. In Vercel, choose **Add New → Project**, import the GitHub repository.
4. Framework preset: **Other**. Build command: leave blank. Output directory: leave blank / root.
5. Click **Deploy**.

No environment variables are needed.
