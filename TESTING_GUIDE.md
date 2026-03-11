# 🧪 Performance Testing Guide

## Quick Start
1. Open http://localhost:3000 in your browser
2. Open DevTools Console (F12 → Console tab)
3. Run: `window.testPerformance()`

## What Was Optimized

### ✅ Critical Fixes (High Impact)
1. **ParticleBackground**: Reduced from 40 to 15 particles
   - Added FPS throttling (30 FPS for background)
   - Optimized canvas context with desynchronized rendering
   - Reduced connection distance (150 → 120)
   - Added device pixel ratio support
   - Debounced resize handler

2. **Removed Heavy Animations**: 
   - Replaced infinite rotate animations in About with static backgrounds
   - Converted Hero floating shapes from Framer Motion to CSS animations
   - Simplified Projects grid (removed layout animations)

3. **GPU Acceleration**: 
   - Changed from global (*) to selective targeting
   - Only animated elements get GPU acceleration now
   - Added proper will-change cleanup

4. **Lenis Smooth Scroll**:
   - Reduced duration: 1.2s → 0.8s (faster response)
   - Added wheelMultiplier for better mouse control
   - Added prevent callback for granular control

5. **Vite Build Optimizations**:
   - Enabled terser minification
   - Split vendor chunks (react, framer-motion, lenis)
   - Drop console.logs in production

### ✅ Development Tools Added
- **FPS Monitor**: Shows real-time FPS in bottom-right (dev only)
- **Performance Optimizer**: Run `window.testPerformance()` in console
- **Performance Config**: Centralized settings in `/src/config/performance.js`

## Testing Commands

### In Browser Console

```javascript
// Run all performance tests
window.testPerformance()

// Individual tests
window.checkFPS()                                    // Monitor FPS for 5 seconds
window.checkMemory()                                 // Check memory usage
window.PerformanceOptimizer.checkAnimations()       // Count animated elements
window.PerformanceOptimizer.checkDOMComplexity()    // Check DOM size/depth
window.PerformanceOptimizer.analyzeBundleSize()     // Check bundle sizes

// Scroll performance test
window.PerformanceOptimizer.measureScrollPerformance()  // Start measuring
// ... scroll the page ...
window.PerformanceOptimizer.stopScrollMeasurement()     // Get results

// Memory leak detection (10 second test)
window.PerformanceOptimizer.checkForMemoryLeaks()

// Layout thrashing detection (10 second test)
window.PerformanceOptimizer.detectLayoutThrashing()
```

## Manual Tests

### 1. Visual Smoothness Test
- [ ] Scroll slowly with mouse wheel - should be buttery smooth
- [ ] Scroll fast - no stuttering or frame drops
- [ ] Click navigation links - smooth animated scroll
- [ ] Filter projects - smooth transitions
- [ ] Hover over cards - smooth hover effects

### 2. FPS Test
- [ ] Check FPS monitor in bottom-right
- [ ] FPS should stay above 55 during scroll
- [ ] FPS should be 60 when idle
- [ ] No sudden drops during animations

### 3. Responsiveness Test
- [ ] Scroll starts immediately on wheel input
- [ ] No delay or lag when changing scroll direction
- [ ] Smooth deceleration when stopping scroll

### 4. Browser DevTools Performance Tab
1. Open DevTools (F12)
2. Go to Performance tab
3. Click Record
4. Scroll through the entire page
5. Stop recording
6. Check for:
   - [ ] No long tasks (yellow/red bars)
   - [ ] Green FPS line should be stable at 60
   - [ ] No excessive memory usage
   - [ ] No layout thrashing (purple bars)

### 5. Lighthouse Audit
1. Open DevTools
2. Go to Lighthouse tab
3. Select "Performance" only
4. Run audit
5. Target scores:
   - [ ] Performance: 90+
   - [ ] First Contentful Paint: < 1.5s
   - [ ] Time to Interactive: < 2.5s
   - [ ] Cumulative Layout Shift: < 0.1

## Expected Results

### Before Optimization
- FPS during scroll: ~30-40 FPS ❌
- Particle count: 40
- Heavy Framer Motion usage: 20+ components
- Continuous rotate animations: 3
- Bundle size: ~400KB

### After Optimization ✅
- FPS during scroll: 55-60 FPS
- Particle count: 15 (optimized)
- Reduced animations: CSS-based where possible
- No continuous rotate animations
- Bundle size: ~300KB (estimated)

## Performance Targets

| Metric | Target | Method |
|--------|--------|--------|
| FPS (scrolling) | 55-60 | FPS Monitor or `window.checkFPS()` |
| FPS (idle) | 60 | FPS Monitor |
| Memory usage | < 50% of limit | `window.checkMemory()` |
| Bundle size (JS) | < 300 KB | `window.PerformanceOptimizer.analyzeBundleSize()` |
| DOM elements | < 1500 | `window.PerformanceOptimizer.checkDOMComplexity()` |
| Scroll latency | < 16ms avg | Measure with DevTools Performance |
| Lighthouse Score | 90+ | Run Lighthouse audit |

## Troubleshooting

### If scroll is still laggy:
1. Check FPS monitor - should be 55-60
2. Run `window.checkFPS()` to verify
3. Check if browser has hardware acceleration enabled
4. Try disabling browser extensions
5. Check DevTools Performance tab for long tasks

### If FPS is low (< 30):
1. Disable ParticleBackground temporarily in Hero.jsx
2. Check memory usage with `window.checkMemory()`
3. Look for memory leaks
4. Check for console errors

### If animations are janky:
1. Check if too many elements animating at once
2. Verify GPU acceleration is working (DevTools → Layers)
3. Reduce animation count or complexity
4. Use CSS animations instead of JS

### If bundle is too large:
1. Run production build: `npm run build`
2. Check dist/ folder sizes
3. Consider lazy loading heavy components
4. Remove unused dependencies

## Browser Compatibility Test

Test in these browsers:
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (if on Mac)
- [ ] Mobile browsers (responsive mode)

## Network Throttling Test
1. Open DevTools → Network tab
2. Set throttling to "Fast 3G"
3. Reload page
4. Check load time (should be < 5s on 3G)

## Next Steps If Issues Persist

1. **Further reduce particles**: Change to 5-10 particles
2. **Disable ParticleBackground**: Comment out completely
3. **Replace more Framer Motion**: Use ScrollFadeIn component
4. **Lazy load sections**: Load below-fold content on demand
5. **Implement virtual scrolling**: For long lists
6. **Add debouncing**: To scroll event handlers
7. **Optimize images**: Compress and convert to WebP
8. **Code split**: Split by route for faster initial load

## Success Criteria

All of these should pass:
- ✅ FPS stays above 55 during active scrolling
- ✅ No visual stuttering or jank
- ✅ Smooth scroll feels responsive and fluid
- ✅ Animations trigger every time on scroll
- ✅ No memory leaks after 1 minute of use
- ✅ Lighthouse performance score > 90
- ✅ Bundle size < 300 KB compressed

## Files Changed
- ✅ vite.config.js - Build optimizations
- ✅ src/index.css - Selective GPU acceleration, CSS animations
- ✅ src/components/SmoothScroll.jsx - Optimized Lenis config
- ✅ src/components/ParticleBackground.jsx - FPS throttling, optimized rendering
- ✅ src/sections/Hero.jsx - CSS animations, reduced particles
- ✅ src/sections/About.jsx - Removed rotate animations
- ✅ src/sections/Projects.jsx - Simplified AnimatePresence
- ✅ src/main.jsx - Loaded performance tools
- ✅ src/components/FPSMonitor.jsx - NEW
- ✅ src/utils/performanceOptimizer.js - NEW
- ✅ src/config/performance.js - NEW
- ✅ src/components/ScrollFadeIn.jsx - NEW (alternative to Framer Motion)
- ✅ src/components/ScrollFadeIn.css - NEW

## Report Template

After testing, record your findings:

**Test Date**: _____________
**Browser**: _____________
**Device**: _____________

**FPS Results**:
- Idle: _____ FPS
- Scrolling: _____ FPS
- Minimum: _____ FPS

**Lighthouse Score**: _____
**Bundle Size**: _____ KB
**Memory Usage**: _____ MB

**Issues Found**:
1. _________________
2. _________________

**Scroll Feel** (1-10): _____
**Overall Performance** (1-10): _____
