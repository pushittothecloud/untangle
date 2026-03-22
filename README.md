# Untangle

A lightweight reflective app that uses CBT-style Socratic questioning to help you slow down, examine stressful thoughts, and leave with one concrete next step.

## Features

- **Guided grounding intro** – Start with a 20-second mindfulness reset
- **8 Socratic questions** – One per screen to examine the situation fairly
- **Smart helpers** – Get gentle prompts when you're stuck
- **Reflection summary** – See what you've learned
- **Google Calendar integration** – Lock in your next step (optional)
- **Saved reflections** – View past sessions
- **Offline-first** – Everything saved locally, no account needed

## How to deploy

### Option 1: GitHub Pages (easiest)

1. Create a new repository on GitHub
2. Push this folder to `main` branch
3. Go to repo Settings > Pages > set source to "main branch"
4. Your app will be at `https://yourusername.github.io/untangle`

### Option 2: Any static host

- Surge: `npm install -g surge` → `surge .`
- Netlify: Drag the folder into netlify.com
- Vercel: Connect your GitHub repo

## Local development

Just open `index.html` in a browser. No build step needed.

## What to test with users

Before shipping:

1. **Does the intro increase completion?** Compare: grounding before questions vs. questions alone
2. **Which first question works best?** "How are you feeling?" vs. "What's weighing on you right now?"
3. **Is "one small step" better phrasing than "what will you do moving forward"?**

## Tech stack

- Vanilla HTML, CSS, JavaScript
- localStorage for persistence
- ~4KB total (unminified)

## License

MIT
