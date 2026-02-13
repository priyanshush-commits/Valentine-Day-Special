"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConfettiPiece = ({ style }: { style: React.CSSProperties }) => (
  <div className="absolute w-2 h-4" style={style}></div>
);

export const SurpriseModal = ({ isOpen, onClose }: SurpriseModalProps) => {
  const [show, setShow] = useState(false);
  const [confetti, setConfetti] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      const newConfetti = Array.from({ length: 100 }).map((_, i) => ({
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * -50}vh`,
          backgroundColor: `hsl(${Math.random() * 360}, 100%, 70%)`,
          animation: `confetti-fall ${Math.random() * 3 + 2}s linear ${Math.random() * 1}s infinite`,
          transform: `rotate(${Math.random() * 360}deg)`,
        },
      }));
      setConfetti(newConfetti);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={show} onOpenChange={handleOpenChange}>
      <DialogContent
        className={cn(
          "bg-transparent border-none shadow-none w-screen h-screen max-w-none max-h-none p-0 flex items-center justify-center transition-all duration-500",
          isOpen ? "screen-shake" : ""
        )}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Surprise</DialogTitle>
        </DialogHeader>
        <div className="absolute inset-0 overflow-hidden">
          {confetti.map(c => <ConfettiPiece key={c.id} style={c.style} />)}
        </div>
        <div className="relative text-center">
            <h2 className="text-6xl md:text-9xl font-bold text-primary-foreground font-headline pop-in" style={{ textShadow: "0 0 20px hsl(var(--primary-hsl)), 0 0 50px hsl(var(--primary-hsl))" }}>
                I Love You
            </h2>
            <div className="absolute -inset-12 text-destructive opacity-30">
                <div className="w-full h-full relative">
                    <span className="absolute text-8xl top-0 left-0 animate-ping" style={{ animationDelay: '0.2s' }}>❤</span>
                    <span className="absolute text-6xl bottom-0 right-0 animate-ping" style={{ animationDelay: '0.5s' }}>❤</span>
                    <span className="absolute text-9xl bottom-1/4 left-1/4 animate-ping" style={{ animationDelay: '0.8s' }}>❤</span>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
