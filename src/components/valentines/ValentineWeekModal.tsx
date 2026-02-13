"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { placeHolderImages } from "@/lib/placeholder-images";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const valentineDays = [
  { day: "Rose Day", emoji: "🌹", message: "May your life be as beautiful as these roses.", image: "rose" },
  { day: "Propose Day", emoji: "💍", message: "In the story of my life, you are the best chapter.", image: "ring" },
  { day: "Chocolate Day", emoji: "🍫", message: "You are as sweet as the finest chocolate.", image: "chocolate" },
  { day: "Teddy Day", emoji: "🧸", message: "A big hug from this teddy, just for you.", image: "teddyBear" },
  { day: "Promise Day", emoji: "🤝", message: "I promise to be with you, today and forever.", image: "holdingHands" },
  { day: "Hug Day", emoji: "🤗", message: "A warm hug to say, you mean the world to me.", image: "hug" },
  { day: "Kiss Day", emoji: "💋", message: "Every kiss from you is a sweet memory.", image: "kiss" },
];

const getImage = (id: string) => placeHolderImages.find(img => img.id === id);

interface ValentineWeekModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValentineWeekModal = ({ isOpen, onClose }: ValentineWeekModalProps) => {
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
  const imageData = getImage(dayData.image);
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-sm w-full p-0">
        <div className="relative w-full aspect-square overflow-hidden">
          {valentineDays.map((day, index) => {
            const img = getImage(day.image);
            return (
              <div
                key={day.day}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300",
                  index === currentDay ? "opacity-100 z-10" : "opacity-0"
                )}
              >
                {img && (
                  <Image
                    src={img.imageUrl}
                    alt={day.day}
                    fill
                    className={cn(
                        "object-cover transition-transform duration-500 ease-in-out",
                        index === currentDay ? "scale-100" : "scale-125"
                    )}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>
            );
          })}
        </div>
        <div className="p-6 pt-2 text-center -mt-16 relative z-20">
          <DialogHeader>
            <DialogTitle className="text-3xl text-primary-foreground font-headline flex items-center justify-center gap-2">
              {dayData.emoji} {dayData.day}
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-primary-foreground/90">{dayData.message}</p>
          <div className="flex justify-between items-center mt-6">
            <Button variant="ghost" size="icon" onClick={() => handleNav('prev')}>
              <ChevronLeft />
            </Button>
            <div className="flex gap-1.5">
                {valentineDays.map((_, index) => (
                    <button key={index} onClick={() => setCurrentDay(index)} className={cn("w-2 h-2 rounded-full bg-primary-foreground/50 transition-all", { "bg-primary-foreground w-4": currentDay === index })}></button>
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
