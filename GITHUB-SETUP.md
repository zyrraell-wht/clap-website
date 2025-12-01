# Push CLAP Website to GitHub - Quick Guide

Your local Git repository is ready! Follow these steps to push to GitHub:

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click the **"+"** icon in top right → **"New repository"**
3. Repository settings:
   - **Name:** `clap-website`
   - **Description:** "CLAP Fashion Brand - Vogue-inspired website with bilingual support"
   - **Visibility:** Public (or Private if you prefer)
   - **DO NOT** check "Initialize with README" 
   - **DO NOT** add .gitignore or license (we already have them)
4. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
cd clap-website
git remote add origin https://github.com/YOUR_USERNAME/clap-website.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username!

## Alternative: Use GitHub CLI (if installed)

If you have GitHub CLI (`gh`) installed:

```bash
cd clap-website
gh repo create clap-website --public --source=. --remote=origin
git push -u origin main
```

## Step 3: Verify Upload

1. Refresh your GitHub repository page
2. You should see all files:
   - index.html
   - about.html
   - article.html
   - css/style.css
   - js/main.js
   - DEPLOYMENT.md
   - .gitignore

## Step 4: Deploy to Vercel (Optional)

Once on GitHub, you can deploy to Vercel:

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your `clap-website` repository
5. Click "Deploy"

Vercel will automatically deploy updates whenever you push to GitHub!

## Future Updates

To push changes later:

```bash
cd clap-website
git add .
git commit -m "Your update message"
git push
```

---

**You're all set!** 🚀 Your CLAP website is ready to be shared with the world.