'use client';

import React, { useEffect, useRef, useState } from 'react';

interface TubesCursorProps {
  colors?: string[];
  lightColors?: string[];
  className?: string;
}

export const TubesCursor: React.FC<TubesCursorProps> = ({
  colors = ['#5e72e4', '#8965e0', '#f5365c'],
  lightColors = ['#21d4fd', '#b721ff', '#f4d03f', '#11cdef'],
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const appRef = useRef<any>(null);
  const [useFallback, setUseFallback] = useState(false);
  const currentColorsRef = useRef<string[]>(colors);

  const randomColors = (count: number) => {
    return new Array(count)
      .fill(0)
      .map(() => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
  };

  const checkWebGLSupport = (): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      return !!(gl && typeof (gl as WebGLRenderingContext).getSupportedExtensions === 'function');
    } catch {
      return false;
    }
  };

  useEffect(() => {
    currentColorsRef.current = colors;
    if (appRef.current?.tubes) {
      try {
        appRef.current.tubes.setColors(colors);
        appRef.current.tubes.setLightsColors(lightColors);
      } catch (_) {}
    }
  }, [colors, lightColors]);

  useEffect(() => {
    let isMounted = true;

    const initTimer = setTimeout(() => {
      if (!isMounted || !canvasRef.current) return;

      // First check WebGL support safely
      if (!checkWebGLSupport()) {
        setUseFallback(true);
        return;
      }

      try {
        const loadModule = new Function('url', 'return import(url)');
        loadModule('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
          .then((module: any) => {
            if (!isMounted || !canvasRef.current) return;
            const TubesCursorFn = module?.default;
            if (typeof TubesCursorFn !== 'function') {
              setUseFallback(true);
              return;
            }

            try {
              const app = TubesCursorFn(canvasRef.current, {
                tubes: {
                  colors: currentColorsRef.current,
                  lights: {
                    intensity: 220,
                    colors: lightColors,
                  },
                },
              });
              appRef.current = app;
            } catch (initErr) {
              console.warn('TubesCursor WebGL init failed, switching to 2D canvas fallback:', initErr);
              if (isMounted) setUseFallback(true);
            }
          })
          .catch((err: any) => {
            console.warn('Failed to load TubesCursor CDN module, using fallback:', err);
            if (isMounted) setUseFallback(true);
          });
      } catch (err) {
        console.warn('Module loader error, using fallback:', err);
        setUseFallback(true);
      }
    }, 150);

    return () => {
      isMounted = false;
      clearTimeout(initTimer);
      if (appRef.current && typeof appRef.current.dispose === 'function') {
        try {
          appRef.current.dispose();
        } catch (_) {}
      }
    };
  }, [lightColors]);

  // Fallback 2D Smooth Interactive Ribbon & Particle Cursor
  useEffect(() => {
    if (!useFallback || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const points: Array<{ x: number; y: number; age: number; maxAge: number; vx: number; vy: number; color: string; size: number }> = [];
    let mouse = { x: width / 2, y: height / 2, moved: false };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = true;

      // Spawn trail particles
      const activeColors = currentColorsRef.current.length > 0 ? currentColorsRef.current : ['#5e72e4', '#8965e0', '#f5365c'];
      for (let i = 0; i < 3; i++) {
        const color = activeColors[Math.floor(Math.random() * activeColors.length)];
        points.push({
          x: mouse.x + (Math.random() - 0.5) * 12,
          y: mouse.y + (Math.random() - 0.5) * 12,
          age: 0,
          maxAge: 35 + Math.random() * 25,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          color,
          size: 6 + Math.random() * 8,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw smooth connecting spline between recent points
      if (points.length > 2) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) / 2;
          const yc = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        ctx.strokeStyle = currentColorsRef.current[0] || '#8FA28A';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.3;
        ctx.stroke();
      }

      // Draw glowing nodes
      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.age / p.maxAge;
        if (progress >= 1) {
          points.splice(i, 1);
          continue;
        }

        const alpha = (1 - progress) * 0.7;
        const currentSize = p.size * (1 - progress * 0.6);

        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [useFallback]);

  const handleClick = () => {
    const newColors = randomColors(3);
    const newLights = randomColors(4);
    currentColorsRef.current = newColors;

    if (appRef.current?.tubes) {
      try {
        appRef.current.tubes.setColors(newColors);
        appRef.current.tubes.setLightsColors(newLights);
      } catch (_) {}
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      id="tubes_cursor_canvas"
      className={`absolute inset-0 pointer-events-auto z-0 ${className}`}
    />
  );
};

export default TubesCursor;
