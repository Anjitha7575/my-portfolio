# Anjitha D: personal site

React (plain JavaScript) + Vite. Ready for Vercel.

## Where to change things

| What you want to change | File |
|---|---|
| Colours | `src/theme.css` (4 ready-made themes inside) |
| Words, projects, links | `src/data.js` |
| Your photo | Put `photo.jpg` in `public/`, then set `photo: '/photo.jpg'` in `src/data.js` |
| Resumes | Replace the PDFs in `public/resume/` (keep the same names) |
| Layout and sizes | `src/styles.css` |

## Run it on your laptop

```
npm install
npm run dev
```

Open http://localhost:5173

## Put it live on Vercel

1. Make a new GitHub repo (for example `portfolio`) and push this folder to it.
2. Go to vercel.com, sign in with GitHub, click **Add New → Project**.
3. Pick the repo. Vercel sees it's Vite on its own. Click **Deploy**.
4. Done. Every `git push` updates the site.

To change the address, open the project in Vercel, then **Settings → Domains**.
