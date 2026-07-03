# Pour & Pull ☕

A personal coffee brewing journal — PWA optimised for iPhone home screen.

---

## Deploy to GitHub Pages (one-time setup, ~5 minutes)

### 1. Install dependencies (on your Mac, once)

```bash
node -v   # should be v18+. If not: brew install node
npm install --save-dev @babel/core @babel/preset-react @babel/preset-env
```

### 2. Build the production file

```bash
node build.mjs
```

This produces `index.html` — same app, no Babel warning, no in-browser compiler.

### 3. Push to GitHub

```bash
git init
git add index.html
git commit -m "Initial deploy"
```

Then:
1. Go to [github.com/new](https://github.com/new)
2. Create a repo named `pour-and-pull` (Public)
3. Copy the commands GitHub shows you under "push an existing repository" and run them

### 4. Enable GitHub Pages

1. In your repo → **Settings → Pages**
2. Under **Source**, select **Deploy from a branch**
3. Branch: **main**, folder: **/ (root)** → Save

Your app will be live at:
```
https://YOUR_GITHUB_USERNAME.github.io/pour-and-pull
```

(Takes ~60 seconds to go live the first time.)

### 5. Add to iPhone home screen

1. Open the URL above in **Safari** on your iPhone
2. Tap the **Share** button (box with arrow)
3. Tap **Add to Home Screen**
4. Tap **Add**

Done — Pour & Pull is on your home screen as a standalone app. 🎉

---

## Updating the app in future

Whenever you get an updated `pour-and-pull.html` from Claude:

```bash
node build.mjs
git add index.html
git commit -m "Update app"
git push
```

GitHub Pages redeploys automatically. The app on your phone updates next time you open it with a connection.

---

## Files

| File | Purpose |
|------|---------|
| `pour-and-pull.html` | Source file (edit this / get updates from Claude) |
| `build.mjs` | Build script — compiles JSX to plain JS |
| `index.html` | Production output — deploy this |
