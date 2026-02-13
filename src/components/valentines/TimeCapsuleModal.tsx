"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";

interface TimeCapsuleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STORAGE_KEY = "valentine-time-capsule";

export const TimeCapsuleModal = ({ isOpen, onClose }: TimeCapsuleModalProps) => {
  const [message, setMessage] = useState("");
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Only access localStorage on the client
    try {
        const storedMessage = localStorage.getItem(STORAGE_KEY);
        if (storedMessage) {
            setSavedMessage(storedMessage);
            setIsSaved(true);
        }
    } catch (error) {
        console.error("Could not access localStorage", error);
    }
  }, []);

  const handleSave = () => {
    if (!message.trim()) return;
    try {
        localStorage.setItem(STORAGE_KEY, message);
        setSavedMessage(message);
        setIsSaved(true);
        setMessage(""); // Clear textarea after saving
    } catch (error) {
        console.error("Could not save to localStorage", error);
    }
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      // Reset the "saved" confirmation state when closing, if there is no saved message yet.
      if (!savedMessage) {
        setIsSaved(false);
      }
    }
  };

  if (!isMounted) {
      return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-lg w-full p-8 border-none overflow-hidden aspect-video flex flex-col items-center justify-center">
        <DialogHeader>
          <DialogTitle className="text-3xl text-center text-primary font-headline text-glow">
            Cosmic Time Capsule
          </DialogTitle>
          <DialogDescription className="text-center text-foreground/80">
            Seal a message in the stars for all of time.
          </DialogDescription>
        </DialogHeader>

        {isSaved && savedMessage ? (
          <div className="w-full text-center flex flex-col items-center justify-center gap-4 p-4 animate-fade-in">
             <div
              className={cn(
                "relative w-full h-full p-6 font-alegreya text-lg whitespace-pre-wrap transition-opacity duration-1000",
                "border-2 border-primary/50 rounded-lg",
                "animate-[hologram-flicker_3s_infinite]"
              )}
              style={{
                boxShadow: '0 0 10px hsl(var(--primary-hsl)), 0 0 20px hsl(var(--primary-hsl)), 0 0 40px hsl(var(--accent-hsl)), inset 0 0 15px hsl(var(--primary-hsl) / 0.5)',
              }}
            >
              <p className="text-foreground relative z-10 text-glow">{savedMessage}</p>
            </div>
            <p className="text-accent text-glow mt-4">Your love is sealed in time 💫</p>
          </div>
        ) : (
          <div className="w-full flex flex-col gap-4 mt-4 animate-fade-in">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your timeless message here..."
              className="bg-background/50 border-primary/30 text-foreground ring-offset-background focus-visible:ring-primary h-32"
            />
            <Button
              onClick={handleSave}
              disabled={!message.trim()}
              className="w-full h-12 bg-primary/80 hover:bg-primary text-primary-foreground text-lg font-bold transition-all duration-300 transform hover:scale-105 active:scale-100 disabled:opacity-50 cosmic-pulse"
            >
              <Lock className="mr-2" />
              Lock in the Universe
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
