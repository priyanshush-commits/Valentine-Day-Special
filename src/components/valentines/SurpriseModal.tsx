"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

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
        className={cn(
          "bg-transparent border-none shadow-none w-screen h-screen max-w-none max-h-none p-0 flex items-center justify-center transition-all duration-500",
        )}
        onInteractOutside={(e) => e.preventDefault()}
        style={{
          backgroundColor: isExploding ? 'hsla(var(--background-hsl), 0.3)' : 'transparent',
          backdropFilter: isExploding ? 'blur(10px)' : 'blur(0px)',
          transition: 'background-color 1s, backdrop-filter 1s'
        }}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Supernova Surprise</DialogTitle>
        </DialogHeader>
        
        {isExploding && (
          <div 
            className="absolute inset-0 m-auto w-1 h-1 rounded-full bg-primary"
            style={{
              animation: 'supernova-burst 1.5s cubic-bezier(0.23, 1, 0.32, 1) forwards',
              boxShadow: '0 0 100px 50px hsl(var(--primary-hsl)), 0 0 50px 25px hsl(var(--accent-hsl))',
            }}
          />
        )}
        
        <div className="relative text-center">
            <h2 
              className={cn(
                "text-5xl md:text-8xl font-bold text-primary-foreground font-headline transition-opacity duration-500",
                isExploding ? "opacity-100" : "opacity-0"
              )}
              style={{ 
                textShadow: "0 0 20px hsl(var(--primary-hsl)), 0 0 50px hsl(var(--primary-hsl))",
                transitionDelay: isExploding ? '500ms' : '0ms'
              }}
            >
                Our Love Is Written In The Stars ✨
            </h2>
        </div>
      </DialogContent>
    </Dialog>
  );
};
