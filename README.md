# Daily Briefing Demo

This is a static, share-safe demo of the Daily Briefing concept.

It does not include:

- private SQLite data
- live APIs
- Tailscale links
- passcode logic
- journal or notes from the real app
- local server endpoints

It is safe to publish as a static website on GitHub Pages, Netlify, Vercel, or any basic static host.

Open locally:

```bash
cd "/Users/jackmcgeary/Documents/New project"
python3 -m http.server 9000 --directory demo
```

Then visit:

```text
http://127.0.0.1:9000/
```
