"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface ILoveYouModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConfettiParticle = ({ id }: { id: number }) => {
    const style: React.CSSProperties = {
        '--x': `${Math.random() * 100}vw`,
        '--y': `${Math.random() * 100}vh`,
        '--angle': `${Math.random() * 360}deg`,
        '--duration': `${Math.random() * 3 + 2}s`,
        '--delay': `${Math.random()}s`,
        '--size': `${Math.random() * 8 + 4}px`,
        '--color': `hsl(${Math.random() * 60 + 300}, 100%, 70%)`
    };
    return <div className="confetti-particle" style={style} />;
}

export const ILoveYouModal = ({ isOpen, onClose }: ILoveYouModalProps) => {
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        hideCloseButton
        className={cn(
          "bg-transparent border-none shadow-none w-screen h-screen max-w-none max-h-none p-0 flex items-center justify-center transition-all duration-500 overflow-hidden",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        )}
        style={{
            backgroundColor: 'hsla(var(--background-hsl), 0.5)',
            backdropFilter: 'blur(20px)',
        }}
        onInteractOutside={(e) => {
          e.preventDefault();
          onClose();
        }}
      >
        <DialogHeader>
            <DialogTitle className="sr-only">I Love You</DialogTitle>
        </DialogHeader>
        {isOpen && Array.from({ length: 100 }).map((_, i) => (
            <ConfettiParticle key={i} id={i} />
        ))}
        <div className="relative text-center">
            <h2 
              className="text-7xl md:text-9xl font-bold text-primary font-headline animate-love-glow"
            >
                I Love You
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
