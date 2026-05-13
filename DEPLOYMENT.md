# 🚀 Deployment Guide — Ridwan Parvez Portfolio

## Step-by-step: Deploy to GitHub Pages with GitHub Actions

---

## STEP 1 — Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio`
   - ⚠️ This name must match the `base` in `vite.config.js` — currently set to `/portfolio/`
   - If you name it something else (e.g. `my-site`), update `vite.config.js`:
     ```js
     base: "/my-site/",
     ```
3. Set visibility: **Public** (required for free GitHub Pages)
4. Click **Create repository** — do NOT initialize with README

---

## STEP 2 — Upload project files to GitHub

### Option A: GitHub Desktop (easiest)
1. Install GitHub Desktop: https://desktop.github.com
2. Clone your new empty repo
3. Copy all project files into the cloned folder
4. Commit and push to `main`

### Option B: Command Line
```bash
# Inside your project folder:
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/RidwanParvez24/portfolio.git
git push -u origin main
```

---

## STEP 3 — Enable GitHub Pages in your repository

1. Go to your repo on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** in the left sidebar
4. Under **Build and deployment**:
   - Source: **GitHub Actions** (not "Deploy from a branch")
5. Click **Save**

---

## STEP 4 — Trigger the deployment

The GitHub Actions workflow runs automatically on every push to `main`.

To manually trigger:
1. Go to your repo → **Actions** tab
2. Click **Deploy Portfolio to GitHub Pages**
3. Click **Run workflow** → **Run workflow**

---

## STEP 5 — Visit your live site

After ~2 minutes, your site will be live at:
```
https://RidwanParvez24.github.io/portfolio/
```

---

## File Structure Reference

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions automation
├── src/
│   ├── App.jsx                 ← All portfolio content & components
│   ├── main.jsx                ← React entry point
│   └── index.css               ← Tailwind base styles
├── index.html                  ← HTML shell with meta tags & fonts
├── vite.config.js              ← Build config (update base path here)
├── tailwind.config.js          ← Design tokens
├── postcss.config.js           ← Required for Tailwind
└── package.json                ← Dependencies
```

---

## Customization Quick Reference

### Update your contact details
In `src/App.jsx`, search for and update:
- `ridwanparvez24@gmail.com` — your email
- `https://www.linkedin.com/in/ridwan-parvez/` — your LinkedIn
- `https://github.com/RidwanParvez24` — your GitHub

### Add a new project
Find the `PROJECTS` array in `src/App.jsx` and add a new object:
```js
{
  title: "Your Project Title",
  subtitle: "Subtitle here",
  description: "What problem did it solve? What did you deliver?",
  tags: ["Power BI", "SQL", "Python"],
  metrics: [
    { label: "Key Metric", value: "X%" },
    { label: "Second Metric", value: "Y" },
  ],
  github: "https://github.com/RidwanParvez24/your-repo",
  color: "from-pink-500/10 to-rose-500/5",
  border: "border-pink-500/20 hover:border-pink-400/50",
  accent: "text-pink-400",
  badge: "Analytics",
},
```

### Change the hero headline
Find the `<h1>` tag in the `Hero` component and update the text.

### Add/remove stats
Find the `STATS` array and edit the `value` and `label` fields.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| Site shows 404 | Check that `base` in `vite.config.js` matches your repo name exactly |
| Build fails in Actions | Check the **Actions** tab → click the failed run → expand the error step |
| Styles look broken | Make sure `postcss.config.js` is included in your push |
| Old content showing | GitHub Pages can take 2–5 minutes to propagate after a deploy |

---

## Running Locally

```bash
npm install       # install all dependencies
npm run dev       # start local dev server at http://localhost:5173
npm run build     # build for production into /dist
npm run preview   # preview the production build locally
```

---

**Live URL after deployment:** `https://RidwanParvez24.github.io/portfolio/`
