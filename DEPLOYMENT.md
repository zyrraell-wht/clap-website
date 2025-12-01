# CLAP Website - Vercel Deployment Guide

This guide provides step-by-step instructions for deploying the CLAP fashion website to Vercel.

## Prerequisites

Before deploying, ensure you have:
- A [Vercel account](https://vercel.com/signup) (free tier available)
- [Git](https://git-scm.com/) installed on your computer
- A [GitHub](https://github.com/) account (recommended for continuous deployment)

## Method 1: Deploy via Vercel CLI (Fastest)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Navigate to Your Project

```bash
cd clap-website
```

### Step 3: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate using your email or GitHub account.

### Step 4: Deploy

```bash
vercel
```

The CLI will ask you a few questions:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your personal account or team
- **Link to existing project?** → No (for first deployment)
- **Project name?** → `clap-website` (or your preferred name)
- **Directory?** → `.` (current directory)
- **Override settings?** → No

### Step 5: Production Deployment

Once the preview deployment succeeds, deploy to production:

```bash
vercel --prod
```

Your website will be live at: `https://clap-website.vercel.app` (or your custom domain)

---

## Method 2: Deploy via GitHub (Recommended for Continuous Deployment)

### Step 1: Initialize Git Repository

Navigate to your project directory:

```bash
cd clap-website
git init
```

### Step 2: Create .gitignore

Create a `.gitignore` file:

```bash
echo "node_modules/
.DS_Store
.vercel" > .gitignore
```

### Step 3: Commit Your Files

```bash
git add .
git commit -m "Initial commit: CLAP fashion website"
```

### Step 4: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **"+"** icon → **"New repository"**
3. Name: `clap-website`
4. Keep it **Public** or **Private** (your choice)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Step 5: Push to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/clap-website.git
git branch -M main
git push -u origin main
```

### Step 6: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New"** → **"Project"**
3. Click **"Import Git Repository"**
4. Select your `clap-website` repository
5. Configure project:
   - **Framework Preset:** Other
   - **Root Directory:** `./` (leave as is)
   - **Build Command:** Leave empty (static site)
   - **Output Directory:** `./` (leave as is)
6. Click **"Deploy"**

### Step 7: Automatic Deployments

Every time you push changes to GitHub, Vercel will automatically deploy:

```bash
git add .
git commit -m "Update website design"
git push
```

---

## Method 3: Deploy via Vercel Dashboard (Drag & Drop)

### Step 1: Prepare Your Files

Make sure all your website files are in the `clap-website` folder:
```
clap-website/
├── index.html
├── about.html
├── article.html
├── css/
│   └── style.css
└── js/
    └── main.js
```

### Step 2: Create ZIP Archive (Optional)

You can zip the folder or upload it directly.

### Step 3: Deploy via Dashboard

1. Go to [vercel.com/new](https://vercel.com/new)
2. Sign in to your account
3. Click **"Browse"** or drag your `clap-website` folder
4. Wait for upload to complete
5. Click **"Deploy"**

---

## Custom Domain Setup

### Step 1: Go to Project Settings

1. Open your project in Vercel dashboard
2. Click **"Settings"** → **"Domains"**

### Step 2: Add Domain

1. Enter your domain: `clap.am` or `www.clap.am`
2. Click **"Add"**

### Step 3: Configure DNS

Add these records to your domain registrar (e.g., GoDaddy, Namecheap):

**For `clap.am`:**
- Type: `A`
- Name: `@`
- Value: `76.76.21.21`

**For `www.clap.am`:**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com`

### Step 4: Verify

Wait 24-48 hours for DNS propagation. Vercel will automatically issue an SSL certificate.

---

## Environment Variables (If Needed)

If you add backend features later:

1. Go to **"Settings"** → **"Environment Variables"**
2. Add variables (e.g., API keys)
3. Redeploy for changes to take effect

---

## Useful Vercel Commands

```bash
# Check deployment status
vercel ls

# View logs
vercel logs [deployment-url]

# Remove deployment
vercel remove [project-name]

# Check current project info
vercel inspect
```

---

## Optimization Tips

### 1. Enable Image Optimization

Vercel automatically optimizes images. Consider adding:

```html
<meta name="description" content="CLAP - Contemporary fashion brand">
<meta property="og:image" content="[hero-image-url]">
```

### 2. Add Analytics

In Vercel dashboard:
- Go to **"Analytics"** tab
- Enable **Vercel Analytics** (free tier available)

### 3. Performance

- Minimize CSS/JS in production
- Use WebP image format for better compression
- Enable caching headers

---

## Troubleshooting

### Issue: 404 Error on Deployment

**Solution:** Ensure `index.html` is in the root of your project.

### Issue: Links Not Working

**Solution:** Check that all relative paths in HTML are correct:
- ✅ `href="about.html"` (correct)
- ❌ `href="/about.html"` (may cause issues)

### Issue: CSS Not Loading

**Solution:** Verify CSS path in HTML:
```html
<link rel="stylesheet" href="css/style.css">
```

---

## Support & Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)
- [Vercel Status](https://www.vercel-status.com/)

---

## Quick Deployment Checklist

- [ ] All HTML files in project root
- [ ] CSS and JS in proper subdirectories
- [ ] All image URLs working
- [ ] No hardcoded localhost URLs
- [ ] Navigation links are relative paths
- [ ] Mobile menu functioning
- [ ] Responsive design tested
- [ ] Deploy to Vercel
- [ ] Test live URL
- [ ] Configure custom domain (optional)

---

**Your CLAP website is ready for deployment!** 🚀

For the fastest deployment, use **Method 1** (Vercel CLI) or **Method 2** (GitHub + Vercel) for automatic updates.