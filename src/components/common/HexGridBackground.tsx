import React, { useEffect, useRef } from 'react';

interface HexGridBackgroundProps {
  mousePos: { x: number; y: number; active: boolean };
}

export const HexGridBackground: React.FC<HexGridBackgroundProps> = ({ mousePos }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef(mousePos);
  mouseRef.current = mousePos;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const hexRadius = 34;
    const hexWidth = Math.sqrt(3) * hexRadius;
    const hexHeight = 2 * hexRadius;
    const vertDist = hexHeight * 0.75;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawHex = (cx: number, cy: number, r: number, strokeStyle: string, lineWidth: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { x: mx, y: my, active } = mouseRef.current;
      const cols = Math.ceil(canvas.width / hexWidth) + 2;
      const rows = Math.ceil(canvas.height / vertDist) + 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * hexWidth + (row % 2 === 1 ? hexWidth / 2 : 0);
          const cy = row * vertDist;

          let glow = 0;
          if (active) {
            const dist = Math.hypot(cx - mx, cy - my);
            if (dist < 170) {
              glow = 1 - dist / 170;
            }
          }

          const baseAlpha = 0.06;
          if (glow > 0.05) {
            drawHex(cx, cy, hexRadius - 1, `rgba(22, 139, 235, ${0.18 + glow * 0.75})`, 1 + glow * 1.4);
          } else {
            drawHex(cx, cy, hexRadius - 1, `rgba(255, 255, 255, ${baseAlpha})`, 1);
          }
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
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};
