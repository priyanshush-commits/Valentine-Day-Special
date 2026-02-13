"use client";

import { AnimatedHeart } from "./AnimatedHeart";

export const LoadingScreen = ({ isLoading }: { isLoading: boolean }) => {
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <AnimatedHeart className="w-32 h-32" />
      <p className="mt-8 text-lg font-headline text-primary text-glow">
        Charting our course through the cosmos...
      </p>
    </div>
  );
};
