import { useEffect, useRef } from "react";

interface BarChartProps {
  data: Array<{ month: string; sales: number; rentals: number }>;
}

export function BarChart({ data }: BarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;
    const padding = 40;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (data.length === 0) return;

    // Calculate scales
    const maxValue = Math.max(...data.flatMap(d => [d.sales, d.rentals]));
    const barWidth = (width - 2 * padding) / (data.length * 2.5);
    const yScale = (height - 2 * padding) / maxValue;

    // Draw grid lines
    ctx.strokeStyle = "#f3f4f6";
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i * (height - 2 * padding)) / 5;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw bars
    data.forEach((point, index) => {
      const x = padding + (index * (width - 2 * padding)) / data.length;
      const centerX = x + (width - 2 * padding) / data.length / 2;

      // Sales bar (green)
      const salesHeight = point.sales * yScale;
      ctx.fillStyle = "#10b981";
      ctx.fillRect(
        centerX - barWidth - 2,
        height - padding - salesHeight,
        barWidth,
        salesHeight
      );

      // Rentals bar (blue)
      const rentalsHeight = point.rentals * yScale;
      ctx.fillStyle = "#3b82f6";
      ctx.fillRect(
        centerX + 2,
        height - padding - rentalsHeight,
        barWidth,
        rentalsHeight
      );
    });

    // Draw labels
    ctx.fillStyle = "#6b7280";
    ctx.font = "12px system-ui";
    ctx.textAlign = "center";

    // X-axis labels
    data.forEach((point, index) => {
      const x = padding + (index * (width - 2 * padding)) / data.length;
      const centerX = x + (width - 2 * padding) / data.length / 2;
      ctx.fillText(point.month, centerX, height - 10);
    });

    // Y-axis labels
    ctx.textAlign = "right";
    for (let i = 0; i <= 5; i++) {
      const value = (i * maxValue) / 5;
      const y = height - padding - (i * (height - 2 * padding)) / 5;
      ctx.fillText(Math.round(value).toString(), padding - 10, y + 4);
    }

    // Legend
    ctx.textAlign = "left";
    ctx.fillStyle = "#10b981";
    ctx.fillRect(width - 120, 20, 12, 12);
    ctx.fillStyle = "#6b7280";
    ctx.fillText("Sales", width - 100, 31);

    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(width - 120, 40, 12, 12);
    ctx.fillStyle = "#6b7280";
    ctx.fillText("Rentals", width - 100, 51);

  }, [data]);

  return (
    <div className="w-full h-64">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
