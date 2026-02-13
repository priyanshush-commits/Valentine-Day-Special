"use client";

import { useState, useEffect } from "react";

const Particle = ({ x, y, opacity }: { x: number, y: number, opacity: number }) => {
  return (
    <div
      className="absolute text-primary text-xl pointer-events-none"
      style={{
        left: x,
        top: y,
        opacity,
        transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
        transform: `translate(-50%, -50%) scale(${opacity})`,
        willChange: 'transform, opacity',
        filter: 'blur(1px) brightness(1.5)',
      }}
    >
      ✨
    </div>
  );
};

export function CursorTrail() {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPoints((prevPoints) => [...prevPoints, { x: e.clientX, y: e.clientY }].slice(-20));
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-50 pointer-events-none">
      {points.map((point, index) => (
        <Particle key={index} x={point.x} y={point.y} opacity={(index + 1) / points.length} />
      ))}
    </div>
  );
}
