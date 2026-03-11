/**
 * Performance Monitoring Script
 * Run this in browser console to diagnose performance issues
 */

// Test 1: Count total DOM elements
console.log('=== DOM ANALYSIS ===');
const totalElements = document.getElementsByTagName('*').length;
console.log('Total elements:', totalElements);
console.log(totalElements > 2000 ? '❌ TOO MANY ELEMENTS (>2000)' : '✅ Element count OK');

// Test 2: Count and analyze images
console.log('\n=== IMAGE ANALYSIS ===');
const images = document.querySelectorAll('img');
console.log('Total images:', images.length);

let totalImageSize = 0;
const imagePromises = Array.from(images).map(img => {
  return fetch(img.src, { method: 'HEAD' })
    .then(res => {
      const size = parseInt(res.headers.get('content-length') || 0);
      console.log(`  ${img.src.split('/').pop()}: ${(size / 1024).toFixed(2)} KB`);
      return size;
    })
    .catch(() => 0);
});

Promise.all(imagePromises).then(sizes => {
  totalImageSize = sizes.reduce((a, b) => a + b, 0);
  const totalMB = (totalImageSize / 1024 / 1024).toFixed(2);
  console.log(`Total image size: ${totalMB} MB`);
  console.log(totalImageSize > 5 * 1024 * 1024 ? '❌ IMAGES TOO LARGE (>5MB)' : '✅ Image size OK');
});

// Test 3: Monitor FPS
console.log('\n=== FPS MONITORING ===');
console.log('Monitoring FPS for 10 seconds...');
let lastTime = performance.now();
let frames = 0;
let minFPS = Infinity;
let maxFPS = 0;
const fpsSamples = [];

function checkFPS() {
  frames++;
  const now = performance.now();
  if (now >= lastTime + 1000) {
    const fps = frames;
    fpsSamples.push(fps);
    minFPS = Math.min(minFPS, fps);
    maxFPS = Math.max(maxFPS, fps);
    console.log(`FPS: ${fps}`);
    frames = 0;
    lastTime = now;
  }
  
  if (fpsSamples.length < 10) {
    requestAnimationFrame(checkFPS);
  } else {
    const avgFPS = fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length;
    console.log(`\nFPS Summary:`);
    console.log(`  Average: ${avgFPS.toFixed(1)}`);
    console.log(`  Min: ${minFPS}`);
    console.log(`  Max: ${maxFPS}`);
    console.log(avgFPS < 30 ? '❌ POOR PERFORMANCE (<30 FPS)' : avgFPS < 50 ? '⚠️ MODERATE PERFORMANCE' : '✅ GOOD PERFORMANCE (>50 FPS)');
  }
}
requestAnimationFrame(checkFPS);

// Test 4: Check animations
console.log('\n=== ANIMATION ANALYSIS ===');
const animatedElements = document.querySelectorAll('[style*="animation"], [style*="transition"], .animate-');
console.log('Animated elements:', animatedElements.length);
console.log(animatedElements.length > 50 ? '⚠️ Many animated elements (>50)' : '✅ Animation count OK');

// Test 5: Memory usage (if available)
if (performance.memory) {
  console.log('\n=== MEMORY USAGE ===');
  const used = (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(2);
  const total = (performance.memory.totalJSHeapSize / 1024 / 1024).toFixed(2);
  console.log(`Used: ${used} MB / Total: ${total} MB`);
  console.log(used > 100 ? '⚠️ High memory usage (>100MB)' : '✅ Memory usage OK');
}

// Test 6: Check for layout thrashing
console.log('\n=== LAYOUT THRASHING CHECK ===');
const startTime = performance.now();
let reflows = 0;

// Force reflow 100 times to test
for (let i = 0; i < 100; i++) {
  document.body.offsetHeight; // Force reflow
  reflows++;
}

const reflowTime = performance.now() - startTime;
console.log(`100 reflows took: ${reflowTime.toFixed(2)}ms`);
console.log(reflowTime > 50 ? '⚠️ Slow reflows detected' : '✅ Reflow performance OK');

// Test 7: Bundle size estimate
console.log('\n=== BUNDLE SIZE ===');
fetch(window.location.href)
  .then(res => res.text())
  .then(html => {
    const scripts = html.match(/<script[^>]*src="([^"]+)"/g) || [];
    const styles = html.match(/<link[^>]*href="([^"]+\.css)"/g) || [];
    console.log(`Scripts: ${scripts.length}`);
    console.log(`Stylesheets: ${styles.length}`);
  });

// Test 8: Scroll performance test
console.log('\n=== SCROLL PERFORMANCE TEST ===');
console.log('Scroll the page now for 5 seconds...');

let scrollEvents = 0;
let scrollStart = performance.now();
const handleScroll = () => {
  scrollEvents++;
};

window.addEventListener('scroll', handleScroll, { passive: true });

setTimeout(() => {
  window.removeEventListener('scroll', handleScroll);
  const scrollDuration = (performance.now() - scrollStart) / 1000;
  const eventsPerSecond = scrollEvents / scrollDuration;
  console.log(`Scroll events: ${scrollEvents} in ${scrollDuration.toFixed(1)}s`);
  console.log(`Events per second: ${eventsPerSecond.toFixed(1)}`);
  console.log(eventsPerSecond < 30 ? '❌ LAGGY SCROLL' : '✅ Smooth scroll');
}, 5000);

console.log('\n=== Performance test complete! ===');
console.log('Check the results above for any ❌ or ⚠️ warnings');
