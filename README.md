# Godsgift Ambrose: personal site

## Edit first
- `index.html`: replace every `YOUR-...`, `YOUR_FORM_ID` and `you@example.com`
- `assets/hero.svg`: swap for your photo
- `styles.css`: colours are at the top

## Deploy to GitHub Pages
1. Create a public repository (name it `username.github.io` for a root address).
2. Upload everything in this folder, keeping the `assets` folder. `index.html` must be at the top level.
3. Go to Settings → Pages → Deploy from a branch → `main` and `/ (root)` → Save.
4. Wait a few minutes, then open the address shown there.

Or from a terminal:

    git init
    git add .
    git commit -m "Add personal site"
    git branch -M main
    git remote add origin https://github.com/USERNAME/REPO.git
    git push -u origin main
