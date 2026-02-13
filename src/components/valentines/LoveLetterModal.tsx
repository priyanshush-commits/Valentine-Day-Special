"use client";

import { useState, useEffect, useRef } from "react";
import * as Tone from "tone";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from "@/components/ui/button";
import { Music, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const loveLetterText = `To My Universe,

Across the cosmic sea of stars, my heart orbits only you. Each thought of you is a supernova, brightening my world. You are the gravity that holds my scattered pieces together, the nebula where my dreams are born.

In this vast, infinite galaxy, I'm so glad I found you.

Forever yours,
Your Stargazer ✨`;

interface CosmicLoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CosmicLoveLetterModal = ({ isOpen, onClose }: CosmicLoveLetterModalProps) => {
  const [isRevealed, setRevealed] = useState(false);
  const [isMusicPlaying, setMusicPlaying] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const synthRef = useRef<Tone.Synth | null>(null);
  const melodyRef = useRef<Tone.Sequence | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = new Tone.Synth({
        oscillator: { type: "fmsine" },
        envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.8 },
      }).toDestination();
      synthRef.current.volume.value = -12;

      const melody = new Tone.Sequence((time, note) => {
        synthRef.current?.triggerAttackRelease(note, "8n", time);
      }, ["C4", ["E4", "G4"], "C5", ["E5", "G4"], "A4", "G4", "E4", "D4"]).start(0);
      melody.loop = true;
      melody.interval = "4n";
      melodyRef.current = melody;
    }
    
    return () => {
      if (Tone.Transport.state === 'started') Tone.Transport.stop();
      melodyRef.current?.dispose();
      synthRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setRevealed(true), 300);
    } else {
      setRevealed(false);
      setDisplayedText("");
      if (isMusicPlaying) {
        Tone.Transport.pause();
        setMusicPlaying(false);
      }
    }
  }, [isOpen, isMusicPlaying]);

  useEffect(() => {
    if (isRevealed) {
      let i = 0;
      const type = () => {
        if (i < loveLetterText.length) {
          setDisplayedText(loveLetterText.substring(0, i + 1));
          i++;
          typingTimeoutRef.current = setTimeout(type, 50);
        }
      };
      type();
    }
    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [isRevealed]);

  const handleMusicToggle = async () => {
    if (Tone.context.state !== "running") await Tone.start();
    if (isMusicPlaying) Tone.Transport.pause();
    else Tone.Transport.start();
    setMusicPlaying(!isMusicPlaying);
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-2xl w-full p-8 border-none overflow-hidden aspect-video flex items-center justify-center">
        <DialogHeader>
          <DialogTitle className="sr-only">Cosmic Love Letter</DialogTitle>
        </DialogHeader>
        <div className="relative w-full h-full flex items-center justify-center">
          <div
            className={cn(
              "relative w-full h-full font-alegreya text-lg transition-opacity duration-1000",
              "border-2 border-primary/50 rounded-lg",
              "animate-[hologram-flicker_3s_infinite]"
            )}
            style={{
              opacity: isRevealed ? 1 : 0,
              boxShadow: '0 0 10px hsl(var(--primary-hsl)), 0 0 20px hsl(var(--primary-hsl)), 0 0 40px hsl(var(--accent-hsl)), inset 0 0 15px hsl(var(--primary-hsl) / 0.5)',
            }}
          >
             <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: 'linear-gradient(0deg, transparent 0%, hsla(var(--primary-hsl)/0.2) 50%, transparent 100%)',
                  backgroundSize: '100% 4px',
                  animation: 'scanlines 0.5s linear infinite',
                }}
              />
            <ScrollArea className="h-full w-full rounded-lg">
              <p className="text-foreground relative z-10 text-glow p-6 whitespace-pre-wrap">{displayedText}</p>
            </ScrollArea>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-0 right-0 z-20 text-primary hover:text-primary-foreground hover:bg-primary/80 rounded-full"
            onClick={handleMusicToggle}
          >
            {isMusicPlaying ? <VolumeX /> : <Music />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
