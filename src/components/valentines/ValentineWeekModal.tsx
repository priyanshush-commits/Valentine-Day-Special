"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { placeHolderImages } from "@/lib/placeholder-images";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const valentineDays = [
  { day: "Rose Nebula", emoji: "🌹", message: "A universe of beauty, just like a rose.", image: "planet-rose" },
  { day: "Proposal Black Hole", emoji: "💍", message: "My love for you is as inescapable as a black hole.", image: "planet-propose" },
  { day: "Chocolate Asteroids", emoji: "🍫", message: "Life with you is sweeter than a meteor shower of chocolate.", image: "planet-chocolate" },
  { day: "Teddy Bear Star", emoji: "🧸", message: "A cosmic hug to my favorite star.", image: "planet-teddy" },
  { day: "Promise Supernova", emoji: "🤝", message: "I promise to love you across all galaxies and dimensions.", image: "planet-promise" },
  { day: "Hug Constellation", emoji: "🤗", message: "Lost in the constellation of your embrace.", image: "planet-hug" },
  { day: "Kiss Comet", emoji: "💋", message: "Your kiss travels through my heart like a comet.", image: "planet-kiss" },
];

const getImage = (id: string) => placeHolderImages.find(img => img.id === id);

interface GalaxyWeekModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GalaxyWeekModal = ({ isOpen, onClose }: GalaxyWeekModalProps) => {
  const [currentDay, setCurrentDay] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCurrentDay(0);
    }
  }, [isOpen]);

  const handleNav = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentDay((prev) => (prev + 1) % valentineDays.length);
      } else {
        setCurrentDay((prev) => (prev - 1 + valentineDays.length) % valentineDays.length);
      }
      setIsAnimating(false);
    }, 300);
  };

  const dayData = valentineDays[currentDay];
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-sm w-full p-0 border-none overflow-hidden">
        <div className="relative w-full aspect-square overflow-hidden">
          {valentineDays.map((day, index) => {
            const img = getImage(day.image);
            return (
              <div
                key={day.day}
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  index === currentDay ? "opacity-100 z-10" : "opacity-0"
                )}
              >
                {img && (
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={img.imageUrl}
                      alt={day.day}
                      fill
                      className={cn(
                          "object-cover transition-transform duration-700 ease-in-out",
                          index === currentDay ? "scale-100 rotate-0" : "scale-125 -rotate-12"
                      )}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                 <div className="absolute inset-0 rounded-full ring-4 ring-primary/30 ring-inset animate-pulse" />
              </div>
            );
          })}
        </div>
        <div className="p-6 pt-4 text-center -mt-20 relative z-20">
          <DialogHeader>
            <DialogTitle className="text-3xl text-primary-foreground font-headline flex items-center justify-center gap-2 text-glow">
              {dayData.emoji} {dayData.day}
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-primary-foreground/90 h-10">{dayData.message}</p>
          <div className="flex justify-between items-center mt-4">
            <Button variant="ghost" size="icon" onClick={() => handleNav('prev')}>
              <ChevronLeft />
            </Button>
            <div className="flex gap-1.5">
                {valentineDays.map((_, index) => (
                    <button key={index} onClick={() => setCurrentDay(index)} className={cn("w-2 h-2 rounded-full bg-primary-foreground/50 transition-all", { "bg-primary-foreground w-4 ring-2 ring-primary": currentDay === index })}></button>
                ))}
            </div>
            <Button variant="ghost" size="icon" onClick={() => handleNav('next')}>
              <ChevronRight />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
