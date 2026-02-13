"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";

const colors = {
  'soft-pink-romance': ['#d44e7f', '#f472b6', '#f9a8d4'],
  'dark-love-night': ['#f472b6', '#ec4899', '#d946ef'],
  'royal-purple-glow': ['#a855f7', '#c084fc', '#d8b4fe'],
  'passion-red': ['#ef4444', '#f87171', '#fb7185'],
};

export const FloatingHearts = () => {
  const [hearts, setHearts] = useState<any[]>([]);
  const { theme } = useTheme();

  useEffect(() => {
    const createHearts = () => {
      const newHearts = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        style: {
          left: `${Math.random() * 100}vw`,
          animationDuration: `${Math.random() * 5 + 5}s`,
          animationDelay: `${Math.random() * 5}s`,
          fontSize: `${Math.random() * 20 + 10}px`,
          color: colors[theme][Math.floor(Math.random() * colors[theme].length)],
        },
      }));
      setHearts(newHearts);
    };
    
    createHearts();
  }, [theme]);

  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute bottom-[-50px] animate-float"
          style={heart.style}
        >
          ♥
        </div>
      ))}
       <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh);
            opacity: 0;
          }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};
