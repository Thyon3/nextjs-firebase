'use client'
import { useEffect, useRef } from 'react';

export default function Chart({ data }: { data: number[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Simple chart drawing
    ctx.clearRect(0, 0, 400, 200);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * 380 + 10;
      const y = 200 - (value / Math.max(...data)) * 180;
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    
    ctx.stroke();
  }, [data]);

  return (
    <div className='bg-white p-4 rounded shadow'>
      <canvas ref={canvasRef} width={400} height={200} className='w-full' />
    </div>
  );
}