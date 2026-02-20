# Quick Start Guide - Scroll Bloom

Get up and running with Scroll Bloom in 5 minutes!

## 🚀 Quick Setup

### 1. Clone or Download

```bash
git clone https://github.com/yourusername/scroll-bloom.git
cd scroll-bloom
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
bun install
```

### 3. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 📝 What You'll See

1. **Hero Section** (Sticky)

   - Green banner with "WELCOME ITZFIZZ" headline
   - 4 stat cards (top and bottom)
   - Orange car that moves as you scroll
   - "Scroll to drive" hint at the bottom

2. **Scroll Down**

   - Car moves from right to left
   - Smooth, fluid motion tied to scroll position
   - Watch the car animation in action!

3. **Below Hero**
   - "BUILT TO PERFORM" section
   - Additional content for scrolling

## 🎨 Try Customizing

### Change the Headline

Edit `src/components/HeroSection.tsx`:

```tsx
<h1 ref={headlineRef} className="...">
  YOUR CUSTOM TEXT {/* Change this */}
</h1>
```

### Change the Stat Cards

Still in `src/components/HeroSection.tsx`:

```tsx
<StatCard
  percentage="42%"          {/* Your number */}
  description="Your text"   {/* Your description */}
  variant="blue"            {/* yellow|dark|blue|orange */}
  delay={0.8}
/>
```

### Change Colors

Edit `src/index.css`, find the `:root` section:

```css
--primary: 120 100% 40%;
 {
  /* Banner green */
}
--stat-yellow: 67 100% 60%;
 {
  /* Yellow card */
}
```

Use HSL color format: `hue saturation% lightness%`

### Adjust Animation Speed

In `src/components/HeroSection.tsx`:

```tsx
// Slower animation? Increase duration
gsap.fromTo(headlineRef.current, {...}, { duration: 1.5 })

// Slower car scroll? Increase scrub value
scrub: 2.5,  {/* Default is 1.5 */}

// Different delays for stat cards
delay={1.0}  {/* Change this */}
```

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `dist/` folder. Ready to deploy!

## 📦 Project Structure Quick Reference

```
src/
├── components/HeroSection.tsx   ← Main animation component
├── pages/Index.tsx              ← Main page
├── index.css                    ← Design tokens & colors
└── main.tsx                     ← Entry point

index.html                       ← HTML file (change title/meta here)
tailwind.config.ts               ← Tailwind configuration
package.json                     ← Dependencies
```

## 🔍 Understanding the Animation

### On Load (First Time Page Opens)

1. Green banner scales horizontally: 0 → 1 (0.9s)
2. Headline fades in and text spacing tightens (1s)
3. Stat cards fade + slide up, one by one (0.7s each, staggered)

### On Scroll (As User Scrolls Down)

1. Car position updates based on scroll amount
2. Formula: `position = 80vw - (scroll_progress × 160vw)`
3. Car moves smoothly from right edge to left edge
4. Animation is tied to scroll, not to time

## ⚡ Performance Tips

1. **Smooth on Desktop**: Should be 60fps
2. **Smooth on Mobile**: Might be 30-50fps (normal)
3. **GPU Acceleration**: Already enabled with `force3D: true`
4. **Heavy Customization**: Avoid adding too many complex animations

## 🐛 Common Issues & Fixes

### Car doesn't move

- Scroll down! The animation starts when you scroll
- Check browser console (F12) for errors
- Refresh the page

### Car movement is choppy

- Check if hardware acceleration is enabled (usually is)
- Try refreshing the page
- Close other browser tabs to free up resources

### Animations don't start

- Wait a moment after page loads
- Check that JavaScript is enabled
- Check browser console for error messages

### Styling looks wrong

- Make sure Tailwind CSS compiled (should happen automatically)
- Try `npm run build` then `npm run preview`
- Clear browser cache (Ctrl+Shift+Delete)

## 📚 Learn More

- **React**: [react.dev](https://react.dev)
- **GSAP**: [gsap.com](https://gsap.com)
- **Tailwind**: [tailwindcss.com](https://tailwindcss.com)
- **Vite**: [vitejs.dev](https://vitejs.dev)

## 🚀 Deploy to GitHub Pages

See `DEPLOYMENT.md` for detailed instructions!

Quick version:

```bash
# 1. Create GitHub repo named "scroll-bloom"
# 2. Update package.json "homepage" field
# 3. Update vite.config.ts with base path
# 4. Push to GitHub
# 5. GitHub Actions auto-deploys!
```

## 🎓 Assignment Resources

- **Assignment Details**: `ASSIGNMENT_CHECKLIST.md`
- **Full Documentation**: `README.md`
- **Deployment Guide**: `DEPLOYMENT.md`

---

**Stuck?** Check the console (F12 → Console tab) for error messages.

**Happy coding! 🎨**
