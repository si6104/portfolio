import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

function ParticleBackground({ particleCount = 50 }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastFrameTime = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return; // Skip animations for accessibility
    }

    const ctx = canvas.getContext('2d', { 
      alpha: true,
      desynchronized: true, // Allow async rendering for better performance
    });
    
    let particles = [];
    const FPS_TARGET = 30; // Lower FPS for background animations (was 60)
    const FRAME_INTERVAL = 1000 / FPS_TARGET;

    // Set canvas size
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    };

    setCanvasSize();
    
    // Debounced resize handler
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(setCanvasSize, 150);
    };
    
    window.addEventListener('resize', handleResize, { passive: true });

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.size = Math.random() * 2 + 1; // Smaller particles
        this.speedX = (Math.random() - 0.5) * 0.3; // Slower movement
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.3 + 0.1; // Lower opacity
        this.color = this.getRandomColor();
      }

      getRandomColor() {
        const colors = [
          'rgba(59, 130, 246,', // Blue
          'rgba(139, 92, 246,', // Purple
          'rgba(16, 185, 129,', // Green
          'rgba(99, 102, 241,', // Indigo
        ];
        return colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around edges
        if (this.x < 0) this.x = window.innerWidth;
        if (this.x > window.innerWidth) this.x = 0;
        if (this.y < 0) this.y = window.innerHeight;
        if (this.y > window.innerHeight) this.y = 0;
      }

      draw() {
        ctx.fillStyle = `${this.color} ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particles
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    // Draw connections between nearby particles (optimized)
    const drawConnections = () => {
      const maxDistance = 120; // Reduced connection distance
      
      for (let i = 0; i < particles.length; i++) {
        // Only check forward to avoid duplicate connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.15; // Lower opacity
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    // Optimized animation loop with FPS throttling
    const animate = (currentTime) => {
      rafRef.current = requestAnimationFrame(animate);
      
      // Throttle to target FPS
      const elapsed = currentTime - lastFrameTime.current;
      if (elapsed < FRAME_INTERVAL) {
        return;
      }
      
      lastFrameTime.current = currentTime - (elapsed % FRAME_INTERVAL);

      // Clear with alpha for slight trail effect
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      drawConnections();
    };

    initParticles();
    rafRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      clearTimeout(resizeTimeout);
    };
  }, [particleCount]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.5 }} // Reduced opacity for subtle effect
    />
  );
}

ParticleBackground.propTypes = {
  particleCount: PropTypes.number,
};

export default ParticleBackground;
