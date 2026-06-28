QUICK START GUIDE
=================

## Your Portfolio is Ready! 🎉

Your modern portfolio website has been created and is ready to customize.

## Location

📂 `/Users/ahmadhassouneh/Documents/Personal/portfolio`

## First Steps (5 minutes)

### 1. Start Development Server
```bash
cd /Users/ahmadhassouneh/Documents/Personal/portfolio
npm run dev
```
Open http://localhost:3000 to see your portfolio

### 2. Customize Your Information

Edit these files to personalize your portfolio:

**app/components/Hero.tsx**
- Change name from "Ahmad Hassouneh" to your name
- Update tagline
- Modify button text

**app/components/Navbar.tsx**
- Update your initials (AH → your initials)
- Add links to your GitHub, LinkedIn, Twitter
- Customize navigation

**app/components/Projects.tsx**
- Replace projects with YOUR actual projects
- Add project descriptions
- Update technology tags
- Add project links

**app/components/Skills.tsx**
- List YOUR technical skills
- Organize by category (Frontend, Backend, etc.)

**app/components/Contact.tsx**
- Update your email
- Add your GitHub profile URL
- Add your LinkedIn profile URL
- Update form action if you want to handle submissions

**app/components/Footer.tsx**
- Update copyright year and name
- Add/remove social media links

## Build & Deploy (10 minutes)

### GitHub Pages (FREE - Recommended)

1. **Create GitHub Repository**
   - Go to https://github.com/new
   - Name: `portfolio`
   - Make it Public
   - Click Create

2. **Push to GitHub**
   ```bash
   cd /Users/ahmadhassouneh/Documents/Personal/portfolio
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repo Settings → Pages
   - Select Source: Deploy from a branch
   - Branch: `gh-pages`
   - Click Save

4. **Done!** 🎊
   - Your site is now live at `https://YOUR_USERNAME.github.io/portfolio`
   - It updates automatically when you push to GitHub

### Alternative: Vercel (2 minutes)

1. Go to https://vercel.com
2. Click Import Project → Select GitHub → Choose portfolio repo
3. Click Deploy
4. Done! Your site is live at `your-project.vercel.app`

## File Structure

```
portfolio/
├── app/
│   ├── components/          # 📝 Edit these!
│   │   ├── Hero.tsx        # Main introduction
│   │   ├── Projects.tsx    # Your projects showcase
│   │   ├── Skills.tsx      # Your technical skills
│   │   ├── Contact.tsx     # Contact section
│   │   ├── Navbar.tsx      # Navigation
│   │   └── Footer.tsx      # Footer
│   ├── layout.tsx
│   ├── page.tsx            # Main page
│   └── globals.css
├── .github/workflows/
│   └── deploy.yml          # Auto-deployment config
├── public/                 # Add images/assets here
├── package.json            # Dependencies
├── next.config.ts          # Next.js config
└── README.md
```

## Styling

The portfolio uses **Tailwind CSS**. To customize:

1. Colors: Edit Tailwind classes in components
2. Fonts: Update `app/globals.css`
3. Layout: Modify component structure

Example - Change hero background:
```tsx
// app/components/Hero.tsx
// OLD: bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
// NEW: bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900
```

## Adding Images

1. Save images to `public/` folder
2. Import and use:
```tsx
import Image from "next/image";

<Image 
  src="/your-image.jpg" 
  alt="Description"
  width={400}
  height={300}
/>
```

## Common Changes

### Change Colors
```tsx
// Replace color names in components
// from-blue-400 to-cyan-400  →  from-purple-400 to-pink-400
```

### Add Your Photo
```tsx
<Image 
  src="/your-photo.jpg"
  alt="Your name"
  width={200}
  height={200}
  className="rounded-full"
/>
```

### Update Social Links
```tsx
<a href="https://github.com/YOUR_USERNAME" target="_blank">
  GitHub
</a>
```

### Add New Section
1. Create new file: `app/components/NewSection.tsx`
2. Add component JSX
3. Import in `app/page.tsx`
4. Add to page

## Testing Locally

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

## Making Changes & Deploying

```bash
# Make your changes in components...

# Test locally
npm run dev

# Commit changes
git add .
git commit -m "Update portfolio with my info"

# Push to GitHub
git push

# GitHub Pages automatically deploys!
# Check site in 2-5 minutes
```

## UI/UX Resources

### Where to Get Design Ideas
- **Dribbble**: https://dribbble.com - portfolio inspiration
- **Behance**: https://www.behance.net - design showcase
- **Awwwards**: https://www.awwwards.com - award-winning sites

### UI Component Libraries
- **ShadcN UI**: https://ui.shadcn.com - beautiful components
- **Tailwind UI**: https://tailwindui.com - premium templates
- **Headless UI**: https://headlessui.com - accessible components

### Icons & Illustrations
- **Heroicons**: https://heroicons.com - free SVG icons
- **Tabler Icons**: https://tabler-icons.io - 5000+ icons
- **Illustrations.dev**: https://illustration.dev - free illustrations

### Colors & Design Tools
- **Coolors**: https://coolors.co - color palette generator
- **Figma**: https://figma.com - design in browser
- **Adobe Color**: https://color.adobe.com - color wheel

### Fonts
- **Google Fonts**: https://fonts.google.com - free web fonts
- **Type Scale**: https://typescale.com - typography calculator

## Next Steps

1. ✅ Edit components with your info
2. ✅ Customize colors and styling
3. ✅ Add your projects
4. ✅ Test locally with `npm run dev`
5. ✅ Push to GitHub
6. ✅ Enable GitHub Pages
7. ✅ Share your portfolio!

## Need Help?

### Documentation
- [README.md](./README.md) - Full documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment guide
- [GITHUB_SETUP.md](./GITHUB_SETUP.md) - GitHub instructions

### Resources
- Next.js docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- React docs: https://react.dev

## Common Issues

### "npm: command not found"
- Install Node.js from https://nodejs.org

### Changes not showing
- Stop server and run `npm run dev` again
- Clear browser cache (Ctrl+Shift+Del)

### Git issues
- Check [GITHUB_SETUP.md](./GITHUB_SETUP.md)
- Make sure SSH key or credentials are set up

### Deploy failed
- Check GitHub Actions: Repository → Actions tab
- Read error messages
- Check build logs

---

You're all set! Start customizing and share your portfolio with the world! 🚀
