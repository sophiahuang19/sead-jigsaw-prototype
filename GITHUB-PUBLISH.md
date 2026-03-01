# How to publish SEAD Academic Lab on GitHub (and get a shareable link)

Follow these steps to put your project on GitHub and turn it into a live site your friends can open.

---

## 1. Install Git (if you don’t have it)

- Download: https://git-scm.com/download/win  
- Run the installer (defaults are fine).  
- Close and reopen PowerShell or Command Prompt after installing.

Check that it works:

```bash
git --version
```

You should see something like `git version 2.x.x`.

---

## 2. Create a new repository on GitHub

1. Log in at **https://github.com**
2. Click the **+** (top right) → **New repository**
3. Fill in:
   - **Repository name:** e.g. `sead-jigsaw-prototype` (or any name you like)
   - **Description:** optional, e.g. “SEAD Academic Lab – jigsaw learning prototype”
   - **Public**
   - **Do not** check “Add a README” (you already have one)
4. Click **Create repository**

You’ll see a page with setup instructions. Keep this tab open; you’ll use the repo URL (e.g. `https://github.com/YOUR-USERNAME/sead-jigsaw-prototype.git`).

---

## 3. Push your project from your computer

**Before you start:** You need the **empty** repo you created in Step 2. On that repo page, GitHub shows a URL like `https://github.com/YourUsername/sead-jigsaw-prototype.git` — you’ll use it in 3E below.

---

**3A. Open the terminal and go to your project**

- Press **Win + R**, type `powershell`, press Enter (or open “PowerShell” from the Start menu).
- Copy-paste this and press Enter:

```powershell
cd c:\Users\Sophi\Desktop\sead-jigsaw-prototype
```

You should see the prompt change to something like `...\sead-jigsaw-prototype>`. You’re now inside your project folder.

---

**3B. Turn this folder into a Git repo**

Type (or copy-paste) and press Enter:

```powershell
git init
```

You should see: `Initialized empty Git repository in ...\sead-jigsaw-prototype\.git\`

---

**3C. Stage all your files**

```powershell
git add .
```

Nothing exciting will print — that’s normal. This just marks every file to be uploaded.

---

**3D. Save a snapshot (commit)**

```powershell
git commit -m "Initial commit: SEAD Academic Lab prototype"
```

You should see a list of files and a line like `X files changed`.

---

**3E. Tell Git where your GitHub repo is**

Replace the URL with **your** repo URL from Step 2 (same as the one GitHub shows when you create the repo). It looks like:

`https://github.com/YOUR-USERNAME/REPO-NAME.git`

Example: if your username is `sophi` and the repo is `sead-jigsaw-prototype`, use:

```powershell
git remote add origin https://github.com/sophi/sead-jigsaw-prototype.git
```

(Change `sophi` and `sead-jigsaw-prototype` to your real username and repo name.)

If you type the URL wrong, you can fix it with:

```powershell
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
```

---

**3F. Rename the branch to main (if needed)**

```powershell
git branch -M main
```

Again, usually no output. That’s fine.

---

**3G. Upload to GitHub (push)**

```powershell
git push -u origin main
```

- **First time:** Windows may open a browser or ask you to sign in to GitHub. Sign in with your GitHub account.
- If it asks for a **password**, GitHub no longer accepts your account password here. You need a **Personal Access Token**:  
  1. On GitHub: your profile picture → **Settings** → **Developer settings** (left) → **Personal access tokens** → **Tokens (classic)** → **Generate new token**.  
  2. Give it a name (e.g. “laptop”), check **repo**, generate, then **copy the token**.  
  3. When the terminal asks for a password, **paste that token** (you won’t see it as you type — that’s normal).

When it works, you’ll see something like `Writing objects: 100% ... done` and branch info. Refresh your repo page on GitHub — all your files should be there.

---

## 4. Turn on GitHub Pages (so the site is live)

1. On your repo page on GitHub, click **Settings**
2. In the left sidebar, click **Pages**
3. Under **Source**, choose **Deploy from a branch**
4. Under **Branch**, select **main** and **/ (root)**, then click **Save**
5. Wait 1–2 minutes. GitHub will build and publish your site.

Your site will be at:

**https://YOUR-USERNAME.github.io/sead-jigsaw-prototype/**

(Use your real GitHub username and repo name.)

---

## 5. Share the link

Send that URL to your friends. They can open it in any browser; no install needed.

---

## Quick reference

| Step              | What you do |
|-------------------|-------------|
| 1. Install Git    | https://git-scm.com/download/win |
| 2. New repo       | GitHub → + → New repository → Create (no README) |
| 3. Push code      | `git init` → `git add .` → `git commit -m "..."` → `git remote add origin ...` → `git push -u origin main` |
| 4. Pages          | Repo → Settings → Pages → Deploy from branch → main → Save |
| 5. Your link      | `https://YOUR-USERNAME.github.io/REPO-NAME/` |

---

## If something goes wrong

- **“git is not recognized”** → Install Git (step 1) and restart the terminal.
- **“failed to push” / “Authentication failed”** → Use a Personal Access Token instead of your password: GitHub → Settings → Developer settings → Personal access tokens.
- **Page shows 404** → Wait a few minutes after enabling Pages, or check that the branch is **main** and the root is **/ (root)**.
- **Styles or links broken** → GitHub Pages serves from a subpath (`/sead-jigsaw-prototype/`). If you use paths like `href="/styles/main.css"`, change them to relative: `href="styles/main.css"` (your project already uses relative paths, so this should be fine).
