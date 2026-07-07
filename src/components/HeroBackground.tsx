import { useEffect, useRef } from 'react';

interface HeroBackgroundProps {
  isDark: boolean;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
  px: number; // Projected 2D x
  py: number; // Projected 2D y
  colorAlpha: number;
  size: number;
}

export default function HeroBackground({ isDark }: HeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    // Speed parameters
    let angleX = 0.001;
    let angleY = 0.002;

    // Interaction values
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const points: Point3D[] = [];
    const numPoints = 120;
    const sphereRadius = Math.min(width, height) * 0.35;

    // Generate points on a 3D sphere (Fibonacci lattice for distribution)
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(1 - (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;

      points.push({
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
        px: 0,
        py: 0,
        colorAlpha: Math.random() * 0.5 + 0.5,
        size: Math.random() * 2 + 1,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left - width / 2) * 0.05;
      targetMouseY = (e.clientY - rect.top - height / 2) * 0.05;
    };

    const handleResize = () => {
      if (!canvas || !container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    container.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Matrix rotations
    const rotateX = (point: Point3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = point.y * cos - point.z * sin;
      const z1 = point.z * cos + point.y * sin;
      point.y = y1;
      point.z = z1;
    };

    const rotateY = (point: Point3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = point.x * cos - point.z * sin;
      const z1 = point.z * cos + point.x * sin;
      point.x = x1;
      point.z = z1;
    };

    // Main animation loop
    const render = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // Dampened mouse tracking
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Adjust rotation speeds relative to mouse position
      const currentAngleX = angleX + mouseY * 0.0001;
      const currentAngleY = angleY + mouseX * 0.0001;

      // Draw background glow blobs
      const centerX = width / 2;
      const centerY = height / 2;

      // 3D Projection
      const fov = sphereRadius * 1.5;

      points.forEach((point) => {
        rotateX(point, currentAngleX);
        rotateY(point, currentAngleY);

        // Perspective projection
        const scale = fov / (fov + point.z);
        point.px = centerX + point.x * scale;
        point.py = centerY + point.y * scale;
      });

      // Draw connections
      ctx.lineWidth = 0.6;
      for (let i = 0; i < points.length; i++) {
        const p1 = points[i];
        if (p1.z > sphereRadius * 0.5) continue; // Skip drawing back lines for 3D realism

        let connections = 0;
        for (let j = i + 1; j < points.length; j++) {
          const p2 = points[j];
          if (p2.z > sphereRadius * 0.5) continue;

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Connect nearby points
          if (distance < 110 && connections < 3) {
            connections++;
            // Calculate opacity based on depth (z coordinate) and distance
            const depthFactor = (sphereRadius - p1.z) / (sphereRadius * 2);
            const distFactor = (110 - distance) / 110;
            const alpha = depthFactor * distFactor * (isDark ? 0.16 : 0.1);

            ctx.strokeStyle = isDark
              ? `rgba(59, 130, 246, ${alpha})` // Blue neon line
              : `rgba(29, 78, 216, ${alpha})`;  // Deep blue line
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.stroke();
          }
        }
      }

      // Draw points
      points.forEach((point) => {
        // Opacity based on depth
        const depthFactor = (sphereRadius - point.z) / (sphereRadius * 2);
        const alpha = depthFactor * point.colorAlpha * (isDark ? 0.7 : 0.5);
        const size = point.size * (1 + depthFactor * 0.8);

        ctx.beginPath();
        ctx.arc(point.px, point.py, size, 0, Math.PI * 2);

        if (isDark) {
          // Inner glowing node
          ctx.fillStyle = `rgba(96, 165, 250, ${alpha})`;
          ctx.shadowColor = '#60a5fa';
          ctx.shadowBlur = size > 2 ? 8 : 0;
        } else {
          ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for lines
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      id="hero-background-container"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        id="hero-3d-canvas"
      />
    </div>
  );
}
