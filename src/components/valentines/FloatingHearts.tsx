"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/providers/ThemeProvider";

const colors = {
  'galaxy-dream': ['hsl(var(--primary-hsl))', 'hsl(var(--accent-hsl))', '#a78bfa', '#f472b6'],
  'soft-pink-romance': ['#d44e7f', '#f472b6', '#f9a8d4'],
  'dark-love-night': ['#f472b6', '#ec4899', '#d946ef'],
};

export const CosmicObjects = () => {
  const [objects, setObjects] = useState<any[]>([]);
  const { theme } = useTheme();

  useEffect(() => {
    const createObjects = () => {
      const newObjects = Array.from({ length: 30 }).map((_, i) => {
        const isHeart = Math.random() > 0.7;
        const size = isHeart ? Math.random() * 25 + 15 : Math.random() * 3 + 1;
        const themeColors = colors[theme as keyof typeof colors] || colors['galaxy-dream'];

        return {
          id: i,
          char: isHeart ? '♥' : '•',
          style: {
            left: `${Math.random() * 100}vw`,
            animationDuration: `${Math.random() * 20 + 15}s`,
            animationDelay: `${Math.random() * 15}s`,
            fontSize: `${size}px`,
            color: themeColors[Math.floor(Math.random() * themeColors.length)],
            filter: isHeart ? `drop-shadow(0 0 10px ${themeColors[Math.floor(Math.random() * themeColors.length)]})` : `blur(${Math.random() > 0.5 ? '1px' : '0px'})`,
            opacity: Math.random() * 0.5 + 0.5,
          },
        }
      });
      setObjects(newObjects);
    };
    
    createObjects();
  }, [theme]);

  return (
    <div
      className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none"
      style={{ zIndex: 3 }}
    >
      {objects.map(obj => (
        <div
          key={obj.id}
          className="absolute bottom-[-50px] animate-float-cosmic"
          style={obj.style}
        >
          {obj.char}
        </div>
      ))}
    </div>
  );
};
