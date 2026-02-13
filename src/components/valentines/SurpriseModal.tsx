"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface SupernovaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupernovaModal = ({ isOpen, onClose }: SupernovaModalProps) => {
  const [show, setShow] = useState(false);
  const [isExploding, setExploding] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShow(true);
      setExploding(false); // Reset animation state
      setTimeout(() => {
        setExploding(true);
      }, 100);
    } else {
      setShow(false);
      setExploding(false);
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
        hideCloseButton
        className={cn(
          "bg-transparent border-none shadow-none w-screen h-screen max-w-none max-h-none p-0 flex items-center justify-center transition-all duration-500 overflow-hidden",
        )}
        onInteractOutside={onClose}
        style={{
          backgroundColor: isExploding ? 'hsla(var(--background-hsl), 0.3)' : 'transparent',
          backdropFilter: isExploding ? 'blur(10px)' : 'blur(0px)',
          transition: 'background-color 1s, backdrop-filter 1s'
        }}
      >
        <DialogHeader>
          <DialogTitle className="sr-only">Supernova Surprise</DialogTitle>
        </DialogHeader>
        
        {isExploding && (
          <div className="absolute inset-0 m-auto flex items-center justify-center pointer-events-none">
            <div className="supernova-core" />
            <div className="supernova-shockwave" />
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="supernova-particle"
                style={{
                  transform: `rotate(${Math.random() * 360}deg)`,
                  animationDelay: `${Math.random() * 0.2}s`,
                }}
              />
            ))}
          </div>
        )}
        
        <div className="relative text-center">
            <h2 
              className={cn(
                "text-5xl md:text-8xl font-bold text-foreground font-headline transition-opacity duration-500 text-glow",
                isExploding ? "opacity-100" : "opacity-0"
              )}
              style={{ 
                transitionDelay: isExploding ? '800ms' : '0ms'
              }}
            >
                Our Love Is Written In The Stars ✨
            </h2>
        </div>
        <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-16 right-4 h-8 w-8 md:top-4 text-primary bg-background/50 hover:text-primary-foreground hover:bg-primary/80 rounded-full z-50"
          >
            <X />
          </Button>
      </DialogContent>
    </Dialog>
  );
};
