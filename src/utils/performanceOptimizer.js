/**
 * Performance Optimizer Utility
 * 
 * Run this in the browser console to identify and fix performance issues
 */

export const PerformanceOptimizer = {
  // 1. Check for heavy animations
  checkAnimations() {
    console.log('🎨 Checking animations...');
    
    const animatedElements = document.querySelectorAll('[class*="motion-"]');
    const totalAnimations = animatedElements.length;
    
    console.log(`Total animated elements: ${totalAnimations}`);
    
    if (totalAnimations > 50) {
      console.warn('⚠️ Too many animated elements! Consider reducing to improve performance.');
    } else {
      console.log('✅ Animation count is acceptable');
    }
    
    return totalAnimations;
  },

  // 2. Check DOM complexity
  checkDOMComplexity() {
    console.log('🏗️ Checking DOM complexity...');
    
    const totalElements = document.querySelectorAll('*').length;
    const depth = this.getMaxDepth(document.body);
    
    console.log(`Total DOM elements: ${totalElements}`);
    console.log(`Max DOM depth: ${depth}`);
    
    if (totalElements > 1500) {
      console.warn('⚠️ Too many DOM elements! Consider lazy loading or virtualization.');
    } else {
      console.log('✅ DOM complexity is acceptable');
    }
    
    if (depth > 15) {
      console.warn('⚠️ DOM is too deep! Consider flattening the structure.');
    } else {
      console.log('✅ DOM depth is acceptable');
    }
    
    return { totalElements, depth };
  },

  getMaxDepth(element, currentDepth = 0) {
    if (!element.children || element.children.length === 0) {
      return currentDepth;
    }
    
    let maxChildDepth = currentDepth;
    for (const child of element.children) {
      maxChildDepth = Math.max(maxChildDepth, this.getMaxDepth(child, currentDepth + 1));
    }
    
    return maxChildDepth;
  },

  // 3. Monitor FPS
  monitorFPS(duration = 5000) {
    console.log(`📊 Monitoring FPS for ${duration/1000} seconds...`);
    
    let frames = 0;
    let lastTime = performance.now();
    const fpsValues = [];
    
    const countFrame = () => {
      frames++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        fpsValues.push(frames);
        console.log(`Current FPS: ${frames}`);
        frames = 0;
        lastTime = currentTime;
      }
      
      if (currentTime < lastTime + duration) {
        requestAnimationFrame(countFrame);
      } else {
        const avgFPS = fpsValues.reduce((a, b) => a + b, 0) / fpsValues.length;
        console.log(`Average FPS: ${avgFPS.toFixed(2)}`);
        
        if (avgFPS < 30) {
          console.error('❌ FPS is too low! Major performance issues detected.');
        } else if (avgFPS < 50) {
          console.warn('⚠️ FPS could be better. Some optimization needed.');
        } else {
          console.log('✅ FPS is good');
        }
      }
    };
    
    requestAnimationFrame(countFrame);
  },

  // 4. Check memory usage
  checkMemory() {
    console.log('🧠 Checking memory usage...');
    
    if (performance.memory) {
      const used = (performance.memory.usedJSHeapSize / 1048576).toFixed(2);
      const total = (performance.memory.totalJSHeapSize / 1048576).toFixed(2);
      const limit = (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2);
      
      console.log(`Used: ${used} MB`);
      console.log(`Total: ${total} MB`);
      console.log(`Limit: ${limit} MB`);
      
      const usagePercent = (used / limit) * 100;
      if (usagePercent > 80) {
        console.error('❌ Memory usage is too high! Memory leak possible.');
      } else if (usagePercent > 50) {
        console.warn('⚠️ Memory usage is moderate. Monitor for leaks.');
      } else {
        console.log('✅ Memory usage is acceptable');
      }
      
      return { used, total, limit, usagePercent: usagePercent.toFixed(2) };
    } else {
      console.warn('Memory API not available in this browser');
      return null;
    }
  },

  // 5. Check scroll performance
  measureScrollPerformance() {
    console.log('📜 Measuring scroll performance...');
    
    let scrollCount = 0;
    let startTime = performance.now();
    const durations = [];
    
    const scrollHandler = () => {
      const duration = performance.now() - startTime;
      durations.push(duration);
      scrollCount++;
      startTime = performance.now();
    };
    
    window.addEventListener('scroll', scrollHandler, { passive: true });
    
    console.log('Scroll the page to measure performance...');
    console.log('Run PerformanceOptimizer.stopScrollMeasurement() to see results');
    
    this._scrollHandler = scrollHandler;
    this._scrollDurations = durations;
  },

  stopScrollMeasurement() {
    if (this._scrollHandler) {
      window.removeEventListener('scroll', this._scrollHandler);
      
      if (this._scrollDurations.length > 0) {
        const avg = this._scrollDurations.reduce((a, b) => a + b, 0) / this._scrollDurations.length;
        const max = Math.max(...this._scrollDurations);
        
        console.log(`Average scroll handler time: ${avg.toFixed(2)}ms`);
        console.log(`Max scroll handler time: ${max.toFixed(2)}ms`);
        console.log(`Total scroll events: ${this._scrollDurations.length}`);
        
        if (avg > 16) {
          console.error('❌ Scroll handlers are too slow! Causing frame drops.');
        } else if (avg > 8) {
          console.warn('⚠️ Scroll handlers could be faster.');
        } else {
          console.log('✅ Scroll performance is good');
        }
      } else {
        console.log('No scroll events recorded');
      }
      
      this._scrollHandler = null;
      this._scrollDurations = null;
    }
  },

  // 6. Detect layout thrashing
  detectLayoutThrashing() {
    console.log('⚡ Detecting layout thrashing...');
    
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const longTasks = entries.filter(e => e.duration > 50);
      
      if (longTasks.length > 0) {
        console.warn(`⚠️ Found ${longTasks.length} long tasks:`);
        longTasks.forEach(task => {
          console.log(`  - Duration: ${task.duration.toFixed(2)}ms`);
        });
      } else {
        console.log('✅ No long tasks detected');
      }
    });
    
    try {
      observer.observe({ entryTypes: ['longtask'] });
      console.log('Monitoring for 10 seconds...');
      
      setTimeout(() => {
        observer.disconnect();
        console.log('Layout thrashing detection complete');
      }, 10000);
    } catch (e) {
      console.warn('Long task API not supported in this browser');
    }
  },

  // 7. Analyze bundle size
  analyzeBundleSize() {
    console.log('📦 Analyzing bundle size...');
    
    const resources = performance.getEntriesByType('resource');
    let totalSize = 0;
    const scripts = [];
    const styles = [];
    
    resources.forEach(resource => {
      if (resource.transferSize) {
        totalSize += resource.transferSize;
        
        if (resource.name.endsWith('.js')) {
          scripts.push({
            name: resource.name.split('/').pop(),
            size: (resource.transferSize / 1024).toFixed(2)
          });
        } else if (resource.name.endsWith('.css')) {
          styles.push({
            name: resource.name.split('/').pop(),
            size: (resource.transferSize / 1024).toFixed(2)
          });
        }
      }
    });
    
    console.log(`Total transfer size: ${(totalSize / 1024).toFixed(2)} KB`);
    console.log('\nJavaScript files:');
    scripts.forEach(s => console.log(`  ${s.name}: ${s.size} KB`));
    console.log('\nCSS files:');
    styles.forEach(s => console.log(`  ${s.name}: ${s.size} KB`));
    
    const jsSize = scripts.reduce((acc, s) => acc + parseFloat(s.size), 0);
    if (jsSize > 500) {
      console.error('❌ JavaScript bundle is too large! Consider code splitting.');
    } else if (jsSize > 300) {
      console.warn('⚠️ JavaScript bundle could be smaller.');
    } else {
      console.log('✅ JavaScript bundle size is acceptable');
    }
    
    return { totalSize: (totalSize / 1024).toFixed(2), scripts, styles };
  },

  // 8. Check for memory leaks
  checkForMemoryLeaks(interval = 1000, iterations = 10) {
    console.log(`🔍 Checking for memory leaks over ${iterations} seconds...`);
    
    const samples = [];
    let count = 0;
    
    const sampleMemory = () => {
      if (performance.memory) {
        samples.push(performance.memory.usedJSHeapSize);
        count++;
        
        if (count < iterations) {
          setTimeout(sampleMemory, interval);
        } else {
          this.analyzeMemorySamples(samples);
        }
      } else {
        console.warn('Memory API not available');
      }
    };
    
    sampleMemory();
  },

  analyzeMemorySamples(samples) {
    const first = samples[0];
    const last = samples[samples.length - 1];
    const increase = last - first;
    const increasePercent = (increase / first) * 100;
    
    console.log(`Initial memory: ${(first / 1048576).toFixed(2)} MB`);
    console.log(`Final memory: ${(last / 1048576).toFixed(2)} MB`);
    console.log(`Increase: ${(increase / 1048576).toFixed(2)} MB (${increasePercent.toFixed(2)}%)`);
    
    if (increasePercent > 20) {
      console.error('❌ Possible memory leak detected! Memory increased significantly.');
    } else if (increasePercent > 10) {
      console.warn('⚠️ Memory usage increased moderately. Monitor for leaks.');
    } else {
      console.log('✅ Memory usage is stable');
    }
  },

  // 9. Run all tests
  runAllTests() {
    console.log('🚀 Running all performance tests...\n');
    
    console.log('═══════════════════════════════════════════════');
    this.checkAnimations();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.checkDOMComplexity();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.monitorFPS(5000);
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.checkMemory();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.analyzeBundleSize();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.detectLayoutThrashing();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('═══════════════════════════════════════════════');
    this.checkForMemoryLeaks();
    console.log('═══════════════════════════════════════════════\n');
    
    console.log('All tests started! Some tests will complete over time.');
  }
};

// Make it available globally
window.PerformanceOptimizer = PerformanceOptimizer;

// Quick shortcuts
window.testPerformance = () => PerformanceOptimizer.runAllTests();
window.checkFPS = () => PerformanceOptimizer.monitorFPS(5000);
window.checkMemory = () => PerformanceOptimizer.checkMemory();

console.log('✅ Performance Optimizer loaded!');
console.log('Run: window.testPerformance() to run all tests');
console.log('Or use: window.PerformanceOptimizer.[testName]()');
