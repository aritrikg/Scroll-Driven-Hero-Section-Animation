# Deployment Guide - Scroll Bloom

This guide provides step-by-step instructions to deploy the Scroll Bloom project on GitHub Pages.

## Prerequisites

- Git installed on your machine
- A GitHub account
- The Scroll Bloom project cloned locally

## Step 1: Update package.json

Add the `homepage` field to your `package.json`:

```json
{
  "name": "scroll-bloom",
  "private": false,
  "version": "1.0.0",
  "homepage": "https://yourusername.github.io/scroll-bloom",
  "type": "module",
  ...
}
```

Replace `yourusername` with your actual GitHub username.

## Step 2: Update Vite Config

Modify `vite.config.ts` to set the base path:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  base: "/scroll-bloom/", // Add this line
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

## Step 3: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `scroll-bloom`
3. Do NOT initialize with README (we already have one)

## Step 4: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add remote
git remote add origin https://github.com/yourusername/scroll-bloom.git

# Stage all files
git add .

# Commit
git commit -m "Initial commit: Scroll Bloom animation project"

# Push to main branch
git branch -M main
git push -u origin main
```

## Step 5: Build and Deploy

### Option A: Manual Deployment

```bash
# Install dependencies
npm install

# Build production version
npm run build

# Deploy to GitHub Pages using gh-pages package
npm install --save-dev gh-pages

# Add deploy scripts to package.json
```

Update your `package.json` scripts section:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

Then run:

```bash
npm run deploy
```

### Option B: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
          cname: scroll-bloom.yourdomain.com # Optional custom domain
```

Commit and push this file:

```bash
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Actions deployment workflow"
git push
```

## Step 6: Enable GitHub Pages

1. Go to your repository settings
2. Navigate to "Pages" (left sidebar)
3. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select `gh-pages` and `/root`
4. Click "Save"

## Step 7: Verify Deployment

1. Wait 2-3 minutes for GitHub to build and deploy
2. Visit: `https://yourusername.github.io/scroll-bloom`
3. Verify all assets load correctly

## Troubleshooting

### Blank page or 404 errors

**Problem**: Assets not loading (images, CSS, JS)  
**Solution**: Make sure `homepage` in `package.json` and `base` in `vite.config.ts` match

### CSS not applying

**Problem**: Styles appear broken  
**Solution**: Check that Tailwind CSS build process completed. Run `npm run build` locally first.

### Image not displaying

**Problem**: Car image shows as broken  
**Solution**: Verify `src/assets/car.png` exists and is properly imported with correct relative path

### GitHub Pages not updating

**Problem**: Changes pushed but site not updated  
**Solution**:

- Clear browser cache (Ctrl+Shift+Del)
- Wait 5+ minutes for GitHub to rebuild
- Check Actions tab to see if build failed
- Verify `gh-pages` branch exists in repository

### Custom Domain Setup (Optional)

To use a custom domain:

1. Update your DNS records (or CNAME) to point to GitHub Pages
2. Add domain name in repository Settings → Pages → Custom domain
3. Update `homepage` in `package.json` to your domain

Example `package.json`:

```json
{
  "homepage": "https://your-custom-domain.com"
}
```

## Updating Your Deployment

After making changes locally:

```bash
# Commit changes
git add .
git commit -m "Your commit message"
git push origin main
```

If using GitHub Actions, deployment happens automatically.  
If using manual deployment:

```bash
npm run deploy
```

## Environment Variables

If your project uses environment variables, create `.env.production`:

```env
VITE_API_URL=https://your-api.com
VITE_APP_NAME=Scroll Bloom
```

Build will use these during production build:

```bash
npm run build
```

## Performance Optimization

To optimize your deployment:

1. **Minify assets**: Already handled by Vite
2. **Gzip compression**: Enable in GitHub Pages settings
3. **Caching**: Set cache headers for static assets
4. **Lazy loading**: Consider lazy-loading GSAP plugins

## Security Best Practices

- Never commit `.env` files with secrets
- Use GitHub Secrets for sensitive data
- Keep dependencies updated: `npm audit fix`
- Review Actions workflows for security

## Support & Resources

- [GitHub Pages Documentation](https://pages.github.com)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Actions Documentation](https://docs.github.com/actions)

---

**Happy deploying! 🚀**
