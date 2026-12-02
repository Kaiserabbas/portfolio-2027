import { useEffect, useRef, useState } from 'react';

export default function FlickeringGrid({
  squareSize = 2,
  gridGap = 3,
  flickerChance = 0.25,
  maxOpacity = 0.28,
  className = '',
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );

  // Watch html.dark class changes so grid color adapts immediately on theme toggle
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let cols = 0;
    let rows = 0;
    let squares = new Float32Array(0);
    let dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;

    const setupGrid = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = window.devicePixelRatio || 1;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const step = squareSize + gridGap;
      cols = Math.ceil(width / step);
      rows = Math.ceil(height / step);

      squares = new Float32Array(cols * rows);
      for (let i = 0; i < squares.length; i++) {
        squares[i] = Math.random() * maxOpacity;
      }
    };

    setupGrid();

    const resizeObserver = new ResizeObserver(() => {
      setupGrid();
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const colorRgb = isDark ? '229, 231, 235' : '17, 24, 39';
    const effectiveMaxOpacity = isDark ? maxOpacity : maxOpacity * 0.65;

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < flickerChance * dt * 6) {
          squares[i] = Math.random() * effectiveMaxOpacity;
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const step = squareSize + gridGap;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const opacity = squares[r * cols + c];
          if (opacity <= 0.01) continue;
          ctx.fillStyle = `rgba(${colorRgb}, ${opacity})`;
          ctx.fillRect(
            c * step * dpr,
            r * step * dpr,
            squareSize * dpr,
            squareSize * dpr
          );
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [squareSize, gridGap, flickerChance, maxOpacity, isDark]);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      <canvas ref={canvasRef} className="pointer-events-none block" />
    </div>
  );
}
