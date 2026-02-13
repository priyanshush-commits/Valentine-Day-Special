"use client";

import { cn } from "@/lib/utils";

export const AnimatedHeart = ({ className }: { className?: string }) => {
  return (
    <div className={cn("relative w-24 h-24", className)}>
      <style jsx>{`
        .heart {
          position: absolute;
          width: 100%;
          height: 100%;
          animation: heartbeat 1.5s infinite;
          filter: drop-shadow(0 0 15px hsla(var(--primary-hsl) / 0.8));
        }
        .heart::before,
        .heart::after {
          content: "";
          position: absolute;
          top: 0;
          width: 52%;
          height: 80%;
          border-radius: 50% 50% 0 0;
          background: hsl(var(--primary));
        }
        .heart::before {
          left: 50%;
          transform: rotate(-45deg);
          transform-origin: 0 100%;
        }
        .heart::after {
          left: 0;
          transform: rotate(45deg);
          transform-origin: 100% 100%;
        }
        @keyframes heartbeat {
          0% { transform: scale(0.95); }
          5% { transform: scale(1.1); }
          39% { transform: scale(0.85); }
          45% { transform: scale(1); }
          60% { transform: scale(0.95); }
          100% { transform: scale(0.9); }
        }
      `}</style>
      <div className="heart"></div>
    </div>
  );
};
