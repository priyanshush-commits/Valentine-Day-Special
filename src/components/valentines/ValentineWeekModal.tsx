"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const valentineDays = [
  {
    day: "Rose Nebula",
    emoji: "🌹",
    message: "A universe of beauty, just like a rose.",
    fullMessage: "In the cosmos of my heart, you are the most radiant rose, each petal a star, each thought of you a galaxy.",
  },
  {
    day: "Proposal Black Hole",
    emoji: "💍",
    message: "My love for you is an inescapable gravity.",
    fullMessage: "Let's merge our worlds into a single, brilliant galaxy. Will you be the constant star in my sky?",
  },
  {
    day: "Chocolate Asteroids",
    emoji: "🍫",
    message: "Life with you is sweeter than a meteor shower of chocolate.",
    fullMessage: "You sweeten my universe. Each moment with you is a delicious discovery, sweeter than any cosmic dust or chocolate asteroid.",
  },
  {
    day: "Teddy Bear Star",
    emoji: "🧸",
    message: "A cosmic hug to my favorite star.",
    fullMessage: "In the vastness of space, you are my cozy constellation, my warm and cuddly teddy bear star. Your hugs are my favorite nebula.",
  },
  {
    day: "Promise Supernova",
    emoji: "🤝",
    message: "I promise to love you across all galaxies and dimensions.",
    fullMessage: "I promise to be your gravity when you feel adrift, to be your light in the darkness, and to love you with the fire of a supernova, forever.",
  },
  {
    day: "Hug Constellation",
    emoji: "🤗",
    message: "Lost in the constellation of your embrace.",
    fullMessage: "Your embrace is my favorite constellation, a place where I feel perfectly aligned and infinitely safe. Let me stay here forever.",
  },
  {
    day: "Kiss Comet",
    emoji: "💋",
    message: "Your kiss travels through my heart like a comet.",
    fullMessage: "Every kiss from you is a comet streaking across my soul, leaving a trail of stardust and light that brightens my entire existence.",
  },
];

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
          {valentineDays.map((day, index) => (
            <div
              key={day.day}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center p-8",
                index === currentDay ? "opacity-100 z-10" : "opacity-0"
              )}
            >
              <p className="font-alegreya text-xl text-center text-foreground text-glow leading-relaxed">
                {day.fullMessage}
              </p>
            </div>
          ))}
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
           <div className="absolute inset-0 ring-4 ring-primary/30 ring-inset animate-pulse" />
        </div>
        <div className="p-6 pt-4 text-center -mt-20 relative z-20">
          <DialogHeader>
            <DialogTitle className="text-3xl text-foreground font-headline flex items-center justify-center gap-2 text-glow">
              {dayData.emoji} {dayData.day}
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-foreground h-10">{dayData.message}</p>
          <div className="flex justify-between items-center mt-4">
            <Button variant="ghost" size="icon" onClick={() => handleNav('prev')} className="rounded-full">
              <ChevronLeft />
            </Button>
            <div className="flex gap-1.5">
                {valentineDays.map((_, index) => (
                    <button key={index} onClick={() => setCurrentDay(index)} className={cn("w-2 h-2 rounded-full bg-foreground/50 transition-all", { "bg-primary w-4 ring-2 ring-primary/50": currentDay === index })}></button>
                ))}
            </div>
            <Button variant="ghost" size="icon" onClick={() => handleNav('next')} className="rounded-full">
              <ChevronRight />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
