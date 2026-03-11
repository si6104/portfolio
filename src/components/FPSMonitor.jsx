import { useEffect, useState } from 'react';

/**
 * FPS Monitor - Shows real-time FPS for debugging
 * Only rendered in development mode
 */
function FPSMonitor() {
  const [fps, setFps] = useState(60);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (import.meta.env.PROD) return; // Only in development

    let frames = 0;
    let lastTime = performance.now();
    let rafId;

    const measureFPS = (currentTime) => {
      frames++;

      if (currentTime >= lastTime + 1000) {
        setFps(frames);
        frames = 0;
        lastTime = currentTime;
      }

      rafId = requestAnimationFrame(measureFPS);
    };

    rafId = requestAnimationFrame(measureFPS);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (import.meta.env.PROD || hidden) return null;

  const fpsColor = fps >= 55 ? 'bg-green-500' : fps >= 30 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      <div className={`${fpsColor} text-white px-3 py-2 rounded-lg shadow-lg font-mono text-sm`}>
        {fps} FPS
      </div>
      <button
        onClick={() => setHidden(true)}
        className="bg-gray-800 text-white px-2 py-1 rounded text-xs hover:bg-gray-700"
        title="Hide FPS monitor"
      >
        ×
      </button>
    </div>
  );
}

export default FPSMonitor;
