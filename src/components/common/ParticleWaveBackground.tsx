import React, { useEffect, useRef } from 'react';

export const ParticleWaveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      time += 0.022;
      const w = canvas.width;
      const h = canvas.height;

      // Deep teal-navy gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#041E30');
      grad.addColorStop(0.5, '#072C44');
      grad.addColorStop(1, '#07182D');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const cols = 38;
      const rows = 18;
      const spacingX = w / (cols - 4);
      const spacingY = (h * 0.65) / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c - 2) * spacingX;
          const wave =
            Math.sin(c * 0.25 + time) * 38 +
            Math.cos(r * 0.35 + time * 0.8) * 28;
          const y = h * 0.22 + r * spacingY + wave;

          const depth = (r / rows);
          const radius = 1.4 + depth * 2.6;
          const alpha = 0.2 + depth * 0.65;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
