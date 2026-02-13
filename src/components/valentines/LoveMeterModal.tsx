"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { AnimatedHeart } from "./AnimatedHeart";

interface LoveMeterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getMessage = (percentage: number) => {
  if (percentage === 100) return "A perfect match! Written in the stars!";
  if (percentage >= 95) return "An undeniable, powerful connection!";
  if (percentage >= 90) return "A truly special and deep bond of love!";
  return "Incredibly strong love, full of passion!";
};

export const LoveMeterModal = ({ isOpen, onClose }: LoveMeterModalProps) => {
  const [percentage, setPercentage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsComplete(false);
      setProgress(0);
      const randomPercent = Math.floor(Math.random() * (100 - 85 + 1)) + 85;
      setPercentage(randomPercent);

      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev < randomPercent) {
            return prev + 1;
          }
          clearInterval(interval);
          setIsComplete(true);
          return randomPercent;
        });
      }, 30);

      return () => clearInterval(interval);
    }
  }, [isOpen]);
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center text-primary font-headline">Love Meter</DialogTitle>
          <DialogDescription className="text-center">Calculating your cosmic connection...</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center gap-6 py-8">
          {isComplete && percentage === 100 ? (
            <AnimatedHeart className="w-32 h-32" />
          ) : (
            <div className="w-32 h-32 flex items-center justify-center text-5xl font-bold text-primary text-glow">
              {progress}%
            </div>
          )}
          <div className="w-full">
            <Progress value={progress} className="h-4 [&>div]:bg-primary" />
          </div>
          <p className="text-lg text-center h-12 transition-opacity duration-500" style={{ opacity: isComplete ? 1 : 0 }}>
            {getMessage(percentage)}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
