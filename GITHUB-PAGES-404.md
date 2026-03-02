# Fixing 404 on GitHub Pages

If you see "File not found" or "There isn't a GitHub Pages site here," try these steps.

---

## 1. Check that your files are on GitHub

1. Open **https://github.com/sophiahuang19/sead-jigsaw-prototype**
2. Look at the list of files. You should see **index.html** at the **top level** (same level as README.md), not inside another folder.
3. If **index.html** is missing or inside a folder (e.g. `sead-jigsaw-prototype/index.html`), the site won’t load at the root URL. All your HTML files need to be in the **root** of the repo.

---

## 2. Check GitHub Pages settings

1. In the repo, go to **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Under **Branch**, select **main** and **/ (root)**.
4. Click **Save**.
5. Wait 1–2 minutes and try the site again.

---

## 3. Use the exact URL (case-sensitive)

GitHub Pages is **case-sensitive**. Use these URLs exactly (all lowercase):

- Homepage: **https://sophiahuang19.github.io/sead-jigsaw-prototype/**
- Group Essays: **https://sophiahuang19.github.io/sead-jigsaw-prototype/group-essays.html**
- Home Group: **https://sophiahuang19.github.io/sead-jigsaw-prototype/home-group.html**

Wrong: `Group-Essays.html` or `INDEX.HTML`  
Right: `group-essays.html`, `index.html`

---

## 4. If files are missing: push again from your computer

If index.html (or other files) don’t appear at the repo root on GitHub:

1. Open PowerShell in your project folder:
   ```powershell
   cd c:\Users\Sophi\Desktop\sead-jigsaw-prototype
   ```
2. Check what Git sees:
   ```powershell
   git status
   ```
3. Add and push:
   ```powershell
   git add -A
   git commit -m "Ensure all files at root for GitHub Pages"
   git push origin main
   ```
4. Wait 1–2 minutes, then reload **https://sophiahuang19.github.io/sead-jigsaw-prototype/**

---

## 5. Repo name and visibility

- The URL must match the repo name exactly: **sead-jigsaw-prototype** (lowercase, with hyphen).
- The repo must be **Public** for the free Pages URL to work (Settings → General → Danger Zone → Change repository visibility).

---

## Quick checklist

| Check | What to do |
|-------|------------|
| index.html at repo root on GitHub? | If not, fix repo structure and push. |
| Pages: Deploy from branch **main**, folder **/ (root)**? | Settings → Pages → Save. |
| URL lowercase? | Use `.../sead-jigsaw-prototype/` and `.../group-essays.html`. |
| Repo public? | Settings → General → visibility = Public. |
