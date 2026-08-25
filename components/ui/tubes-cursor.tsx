'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

interface TubesCursorProps {
  colors?: string[];
  lightColors?: string[];
  className?: string;
  showControlBadge?: boolean;
}

const COLOR_PRESETS = [
  {
    name: 'Cyber Aurora',
    tubes: ['#5e72e4', '#8965e0', '#f5365c'],
    lights: ['#21d4fd', '#b721ff', '#f4d03f', '#11cdef'],
  },
  {
    name: 'Emerald Gold',
    tubes: ['#10b981', '#C8A96B', '#8FA28A'],
    lights: ['#34d399', '#fbbf24', '#a7f3d0', '#fef08a'],
  },
  {
    name: 'Neon Sunset',
    tubes: ['#ff007a', '#7928ca', '#ff4d4d'],
    lights: ['#ff0080', '#7928ca', '#ffaa40', '#00dfd8'],
  },
  {
    name: 'Electric Cyan',
    tubes: ['#00f2fe', '#4facfe', '#6b11ff'],
    lights: ['#38ef7d', '#11998e', '#00f2fe', '#ffffff'],
  },
];

export const TubesCursor: React.FC<TubesCursorProps> = ({
  colors = ['#5e72e4', '#8965e0', '#f5365c'],
  lightColors = ['#21d4fd', '#b721ff', '#f4d03f', '#11cdef'],
  className = '',
  showControlBadge = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const appRef = useRef<any>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [presetIndex, setPresetIndex] = useState(0);
  const [currentColors, setCurrentColors] = useState<string[]>(colors);
  const [currentLights, setCurrentLights] = useState<string[]>(lightColors);
  const colorsRef = useRef<string[]>(colors);
  const lightsRef = useRef<string[]>(lightColors);

  const checkWebGLSupport = (): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      return !!(
        gl &&
        typeof (gl as WebGLRenderingContext).getSupportedExtensions === 'function'
      );
    } catch {
      return false;
    }
  };

  const applyColors = useCallback((newTubes: string[], newLights: string[]) => {
    colorsRef.current = newTubes;
    lightsRef.current = newLights;
    setCurrentColors(newTubes);
    setCurrentLights(newLights);

    if (appRef.current?.tubes) {
      try {
        appRef.current.tubes.setColors(newTubes);
        appRef.current.tubes.setLightsColors(newLights);
      } catch (_) {}
    }
  }, []);

  const cycleNextPalette = useCallback(() => {
    const nextIdx = (presetIndex + 1) % COLOR_PRESETS.length;
    setPresetIndex(nextIdx);
    const chosen = COLOR_PRESETS[nextIdx];
    applyColors(chosen.tubes, chosen.lights);
  }, [presetIndex, applyColors]);

  const randomizePalette = useCallback(() => {
    const genRandom = (count: number) =>
      new Array(count)
        .fill(0)
        .map(() => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    const newT = genRandom(3);
    const newL = genRandom(4);
    applyColors(newT, newL);
  }, [applyColors]);

  // Initial WebGL threejs-components loader
  useEffect(() => {
    let isMounted = true;

    const initTimer = setTimeout(() => {
      if (!isMounted || !canvasRef.current) return;

      if (!checkWebGLSupport()) {
        setUseFallback(true);
        return;
      }

      try {
        const loadModule = new Function('url', 'return import(url)');
        loadModule(
          'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
        )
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
                  colors: colorsRef.current,
                  lights: {
                    intensity: 350,
                    colors: lightsRef.current,
                  },
                },
              });
              appRef.current = app;
            } catch (initErr) {
              console.warn(
                'TubesCursor WebGL init failed, switching to 2D canvas fallback:',
                initErr
              );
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
    }, 120);

    return () => {
      isMounted = false;
      clearTimeout(initTimer);
      if (appRef.current && typeof appRef.current.dispose === 'function') {
        try {
          appRef.current.dispose();
        } catch (_) {}
      }
    };
  }, []);

  // Forward mouse moves to canvas if needed
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (canvasRef.current && !useFallback) {
        const event = new MouseEvent('mousemove', {
          clientX: e.clientX,
          clientY: e.clientY,
          bubbles: true,
        });
        canvasRef.current.dispatchEvent(event);
      }
    };
    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [useFallback]);

  // Fallback 2D High-Performance Multi-Ribbon & Glowing Particle Engine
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

    const trailHistory: Array<{ x: number; y: number; t: number }> = [];
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      maxAge: number;
      color: string;
      size: number;
    }> = [];

    const handleMouseMove = (e: MouseEvent) => {
      trailHistory.push({ x: e.clientX, y: e.clientY, t: Date.now() });
      if (trailHistory.length > 28) trailHistory.shift();

      const activeColors =
        colorsRef.current.length > 0
          ? colorsRef.current
          : ['#5e72e4', '#8965e0', '#f5365c'];

      for (let i = 0; i < 3; i++) {
        const color = activeColors[Math.floor(Math.random() * activeColors.length)];
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 16,
          y: e.clientY + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 2.5,
          vy: (Math.random() - 0.5) * 2.5,
          age: 0,
          maxAge: 40 + Math.random() * 30,
          color,
          size: 7 + Math.random() * 12,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Clean old trail points
      const now = Date.now();
      while (trailHistory.length > 0 && now - trailHistory[0].t > 450) {
        trailHistory.shift();
      }

      // Draw multi-layered glowing ribbons
      if (trailHistory.length > 3) {
        const activeColors =
          colorsRef.current.length > 0
            ? colorsRef.current
            : ['#5e72e4', '#8965e0', '#f5365c'];

        activeColors.forEach((col, idx) => {
          ctx.save();
          ctx.beginPath();
          const offsetAngle = (idx * Math.PI * 2) / activeColors.length;
          const offsetX = Math.cos(offsetAngle) * 6;
          const offsetY = Math.sin(offsetAngle) * 6;

          ctx.moveTo(trailHistory[0].x + offsetX, trailHistory[0].y + offsetY);
          for (let i = 1; i < trailHistory.length - 1; i++) {
            const xc = (trailHistory[i].x + trailHistory[i + 1].x) / 2 + offsetX;
            const yc = (trailHistory[i].y + trailHistory[i + 1].y) / 2 + offsetY;
            ctx.quadraticCurveTo(
              trailHistory[i].x + offsetX,
              trailHistory[i].y + offsetY,
              xc,
              yc
            );
          }

          ctx.strokeStyle = col;
          ctx.lineWidth = 14 - idx * 2.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.shadowBlur = 24;
          ctx.shadowColor = col;
          ctx.globalAlpha = 0.55;
          ctx.stroke();
          ctx.restore();
        });
      }

      // Render glowing particle nodes
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.age / p.maxAge;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = (1 - progress) * 0.85;
        const currentSize = p.size * (1 - progress * 0.7);

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 18;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [useFallback]);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="tubes_cursor_canvas"
        className={`fixed inset-0 w-full h-full pointer-events-none z-0 ${className}`}
      />

      {/* Floating Interactive Palette Toggle */}
      {showControlBadge && (
        <div
          id="tubes_cursor_control_badge"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2 p-2 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/80 shadow-xl select-none transition-all hover:scale-105"
        >
          <div className="flex items-center gap-1.5 px-2.5">
            <span className="text-xs font-extrabold text-[#243324]">3D Tubes</span>
            <div className="flex items-center -space-x-1">
              {currentColors.map((c, i) => (
                <span
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-white shadow-xs"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <button
            id="btn_cycle_tubes_palette"
            onClick={cycleNextPalette}
            title="Cycle dynamic theme colors"
            className="min-h-[34px] px-3.5 py-1.5 rounded-xl bg-[#8FA28A] hover:bg-[#7D9178] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center"
          >
            Switch Colors
          </button>

          <button
            id="btn_random_tubes_palette"
            onClick={randomizePalette}
            title="Generate random vibrant colors"
            className="min-h-[34px] min-w-[34px] p-2 rounded-xl bg-[#F7F4ED] hover:bg-[#ECE7DC] border border-[#C7D3C0] text-xs font-bold text-[#243324] transition-all flex items-center justify-center"
          >
            🎲
          </button>
        </div>
      )}
    </>
  );
};

export default TubesCursor;
