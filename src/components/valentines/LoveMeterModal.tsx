"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ConstellationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const stars = [
  { id: 1, cx: "25%", cy: "30%" },
  { id: 2, cx: "75%", cy: "30%" },
  { id: 3, cx: "80%", cy: "60%" },
  { id: 4, cx: "50%", cy: "85%" },
  { id: 5, cx: "20%", cy: "60%" },
];

const lines = [
  { from: { x: "25%", y: "30%" }, to: { x: "75%", y: "30%" } },
  { from: { x: "75%", y: "30%" }, to: { x: "80%", y: "60%" } },
  { from: { x: "80%", y: "60%" }, to: { x: "50%", y: "85%" } },
  { from: { x: "50%", y: "85%" }, to: { x: "20%", y: "60%" } },
  { from: { x: "20%", y: "60%" }, to: { x: "25%", y: "30%" } },
];

export const ConstellationModal = ({ isOpen, onClose }: ConstellationModalProps) => {
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    if (isOpen) {
      const timers: NodeJS.Timeout[] = [];
      for (let i = 1; i <= stars.length + lines.length + 1; i++) {
        timers.push(setTimeout(() => setAnimationStep(i), i * 300));
      }
      return () => {
        timers.forEach(clearTimeout);
        setAnimationStep(0);
      };
    } else {
       setAnimationStep(0);
    }
  }, [isOpen]);

  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-lg aspect-square">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center text-primary font-headline text-glow">Constellation of Love</DialogTitle>
          <DialogDescription className="text-center text-foreground/80">Connecting our stars...</DialogDescription>
        </DialogHeader>
        <div className="relative w-full h-full flex items-center justify-center">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute inset-0">
            {/* Stars */}
            {stars.map((star, index) => (
              <circle
                key={star.id}
                cx={star.cx}
                cy={star.cy}
                r="1.5"
                fill="hsl(var(--primary-hsl))"
                className={cn("transition-opacity duration-500", animationStep > index ? 'opacity-100' : 'opacity-0')}
              >
                <animate attributeName="r" values="0; 2.5; 1.5" dur="1s" begin={`${index * 0.3}s`} fill="freeze" />
                <animate attributeName="opacity" values="0; 1" dur="0.5s" begin={`${index * 0.3}s`} fill="freeze" />
              </circle>
            ))}
            {/* Lines */}
            {lines.map((line, index) => (
              <line
                key={index}
                x1={line.from.x} y1={line.from.y}
                x2={line.to.x} y2={line.to.y}
                stroke="hsla(var(--primary-hsl) / 0.7)"
                strokeWidth="0.5"
                strokeDasharray="100"
                strokeDashoffset="100"
                className={cn(animationStep > stars.length + index ? 'animate-draw' : '')}
                style={{ animation: animationStep > stars.length + index ? `draw-line 1s ease-out forwards` : 'none' }}
              />
            ))}
          </svg>
           <p className={cn("text-lg text-center h-12 transition-opacity duration-500 text-foreground text-glow", animationStep > stars.length + lines.length ? "opacity-100" : "opacity-0")}>
            Our hearts align.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
