DEPLOYMENT GUIDE
================

## Local Development

```bash
cd /Users/ahmadhassouneh/Documents/Personal/portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Build for Production

```bash
# Create production build (outputs to .next and out directories)
npm run build

# Start production server (if needed)
npm start
```

## Deployment Options

### Option 1: GitHub Pages (Recommended - FREE)

1. Follow [GITHUB_SETUP.md](./GITHUB_SETUP.md)
2. GitHub Actions automatically deploys on every push to main
3. Site available at: `https://your-username.github.io/portfolio`

### Option 2: Vercel (Recommended for Next.js)

1. Go to https://vercel.com
2. Click "Import Project"
3. Select your GitHub repository
4. Vercel detects Next.js automatically
5. Click Deploy
6. Your site is live at `your-project.vercel.app`

**Advantages:**
- Faster deployments
- Better performance
- Built-in analytics
- Serverless functions support

### Option 3: Netlify

1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next/static` or `out`
7. Deploy!

### Option 4: AWS S3 + CloudFront

1. Build locally: `npm run build`
2. Upload `out` folder to S3
3. Set up CloudFront distribution
4. Configure domain in Route53

**Advanced - requires AWS knowledge**

### Option 5: Traditional Hosting (Hosting Provider)

1. Build locally: `npm run build`
2. Copy `out` folder contents
3. Upload to your hosting provider via FTP/SFTP
4. Configure domain settings

## Environment Variables for Deployment

### GitHub Pages / Netlify / Vercel

1. Go to repository/project settings
2. Find "Environment Variables" section
3. Add your variables
4. Deploy or redeploy

Example `.env.local` for local development:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Monitoring After Deployment

### GitHub Pages
- Check: Settings → Pages → last deployment status
- View: Actions tab → Deployment workflow status

### Vercel
- Dashboard shows automatic deployments
- Built-in analytics
- Performance monitoring

### Netlify
- Deployment log available in dashboard
- Built-in analytics
- Preview deployments for pull requests

## Custom Domain

### For GitHub Pages
1. Update GitHub Pages settings
2. Add CNAME record in your DNS provider
3. Point to `your-username.github.io`

### For Vercel/Netlify
1. Add domain in project settings
2. Follow their domain configuration guide
3. Usually just one DNS record needed

## Performance Optimization

The portfolio is already optimized:
- ✅ Static HTML generation
- ✅ Minified CSS/JavaScript
- ✅ Image optimization (when added)
- ✅ SEO-friendly structure

## SSL/HTTPS

All modern deployment services provide free SSL:
- GitHub Pages: Automatic HTTPS
- Vercel: Automatic HTTPS
- Netlify: Automatic HTTPS
- Traditional hosting: Use Let's Encrypt (free)

## Database & Backend (Advanced)

If you need a backend:

### Option 1: Serverless (Recommended)
- Vercel Functions
- AWS Lambda
- Google Cloud Functions
- Netlify Functions

### Option 2: Traditional Server
- DigitalOcean
- AWS EC2
- Heroku
- Railway.app

Current portfolio is static and doesn't need a backend, but you can add it:

```typescript
// app/api/contact/route.ts
export async function POST(request: Request) {
  // Handle form submissions
  return Response.json({ success: true });
}
```

## CI/CD Pipeline

GitHub Actions workflow is already configured at `.github/workflows/deploy.yml`

It automatically:
1. Installs dependencies
2. Builds the project
3. Runs tests (if configured)
4. Deploys to GitHub Pages

## Troubleshooting Deployments

### Build failing on GitHub Pages?
- Check Actions tab for error messages
- Verify all dependencies are in package.json
- Check Node version compatibility

### Site shows old content?
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check deployment was successful

### Domain not working?
- DNS propagation takes 24-48 hours
- Verify DNS records are correct
- Check CNAME/A records in DNS provider

## Rollback

If something goes wrong:

```bash
# Go back to previous version
git revert HEAD

# Or reset to specific commit
git reset --hard COMMIT_ID

# Push changes
git push
```

## Monitoring & Analytics

### Add Google Analytics

1. Create property at https://analytics.google.com
2. Add to your environment variables
3. Update components with tracking

### Add Sentry for Error Tracking

1. Create account at https://sentry.io
2. Create React project
3. Add SDK to your app
4. Track errors in production

---

For more help: Check GitHub Actions logs or reach out to the respective platform's support.
