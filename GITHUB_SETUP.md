GITHUB SETUP GUIDE
==================

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio`
3. Description: "My personal portfolio website"
4. Choose Public or Private
5. Skip initializing with README/license (we already have them)
6. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repo on GitHub, you'll see commands to add a remote. Run:

```bash
cd /Users/ahmadhassouneh/Documents/Personal/portfolio

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 3: Enable GitHub Pages

1. Go to your repository: https://github.com/YOUR_USERNAME/portfolio
2. Click "Settings" (gear icon)
3. Scroll to "Pages" section (left sidebar)
4. Under "Source", select "Deploy from a branch"
5. Select branch: `gh-pages`
6. Click Save

## Step 4: Automatic Deployment

GitHub Actions is already configured. Every time you push to main:
- GitHub Actions will automatically build your portfolio
- Deploy it to GitHub Pages
- Available at: `https://YOUR_USERNAME.github.io/portfolio`

## Step 5: Custom Domain (Optional)

If you have a custom domain:

1. Go to Settings > Pages
2. Under "Custom domain", enter your domain (e.g., www.yourname.com)
3. Click Save
4. Update your DNS settings:
   - Create CNAME record pointing to `YOUR_USERNAME.github.io`
   - Or add A records pointing to GitHub's IP addresses

## Updating Your Portfolio

1. Edit files locally
2. Test with `npm run dev`
3. Commit changes: `git commit -am "Update portfolio content"`
4. Push to GitHub: `git push`
5. GitHub Actions will automatically deploy!

## Environment Variables

If you need to add environment variables:

1. Create `.env.local` file in project root
2. Add your variables
3. Access with `process.env.VARIABLE_NAME`

## Troubleshooting

### Site not showing up after push?
- Wait 5 minutes - GitHub Pages can be slow
- Check GitHub Actions in repo: Actions tab → see if build succeeded
- Check repository Settings → Pages → verify source is set to `gh-pages`

### Actions failing?
- Click Actions tab in your repo
- Click the failing workflow
- Check error messages
- Common issues:
  - Node version mismatch
  - Missing dependencies
  - Build errors

### Can't connect to GitHub?
```bash
# Make sure you have GitHub CLI or SSH key set up
# Or use GitHub Desktop (easier for beginners)

# Test connection
ssh -T git@github.com
```

## Next Steps

1. Update personal information in components
2. Add your own projects
3. Customize colors and styling
4. Get your domain working
5. Share your portfolio!
