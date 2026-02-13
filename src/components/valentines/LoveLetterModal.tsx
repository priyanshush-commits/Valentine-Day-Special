"use client";

import { useState, useEffect, useRef } from "react";
import * as Tone from "tone";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Music, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

const loveLetterText = `My Dearest,

On this day of hearts, I find myself lost in thoughts of you. With every beat, my heart whispers your name. You've colored my world with hues of joy and passion I never knew existed.

You are the melody that my soul sways to, the warmth in my coldest days, and the dream I wish to live forever. Thank you for being you.

Forever and always,
Your Secret Admirer ❤️`;

interface LoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoveLetterModal = ({ isOpen, onClose }: LoveLetterModalProps) => {
  const [isEnvelopeOpen, setEnvelopeOpen] = useState(false);
  const [isMusicPlaying, setMusicPlaying] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const synthRef = useRef<Tone.Synth | null>(null);
  const melodyRef = useRef<Tone.Sequence | null>(null);

  useEffect(() => {
    // Initialize Tone.js objects only on the client side, after mount
    synthRef.current = new Tone.Synth({
      oscillator: { type: "fmsine" },
      envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.8 },
    }).toDestination();

    melodyRef.current = new Tone.Sequence((time, note) => {
        synthRef.current?.triggerAttackRelease(note, "8n", time);
    }, ["C4", ["E4", "G4"], "C5", ["E5", "G4"], "C4", "G4", "E4", "C4"]).start(0);
    melodyRef.current.loop = true;
    melodyRef.current.interval = "4n";

    // Cleanup on component unmount
    return () => {
      if (Tone.Transport.state === 'started') {
        Tone.Transport.stop();
      }
      melodyRef.current?.dispose();
      synthRef.current?.dispose();
    };
  }, []);


  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setEnvelopeOpen(true), 500);
    } else {
      setEnvelopeOpen(false);
      setDisplayedText("");
      if (isMusicPlaying) {
        Tone.Transport.pause();
        setMusicPlaying(false);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (isEnvelopeOpen) {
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
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [isEnvelopeOpen]);

  const handleMusicToggle = async () => {
    if (Tone.context.state !== "running") {
      await Tone.start();
    }
    if (isMusicPlaying) {
      Tone.Transport.pause();
    } else {
      Tone.Transport.start();
    }
    setMusicPlaying(!isMusicPlaying);
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-2xl w-full p-0 border-none overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Love Letter</DialogTitle>
        </DialogHeader>
        <div className="w-full aspect-[4/3] flex items-center justify-center p-8">
          <div className={cn("relative w-[300px] h-[200px] transition-transform duration-1000", isEnvelopeOpen && "scale-125")}>
            <div className="absolute w-full h-full bg-secondary rounded-lg shadow-lg"></div>
            <div
              className={cn(
                "absolute w-full h-full perspective-[1000px] transition-transform duration-1000",
                isEnvelopeOpen && "-translate-y-24"
              )}
            >
              <div
                className="absolute w-full h-full bg-background rounded-lg p-4 font-alegreya text-sm whitespace-pre-wrap overflow-y-auto transform transition-transform duration-1000 shadow-2xl border-2 border-primary/50"
                style={{
                  transform: isEnvelopeOpen
                    ? "rotateX(0deg)"
                    : "rotateX(90deg)",
                  boxShadow: '0 0 20px rgba(var(--glow-color), 0.7)'
                }}
              >
                {displayedText}
              </div>
            </div>
            <div className="absolute w-full h-full">
              <div
                className="absolute top-0 left-0 w-0 h-0 border-l-[150px] border-r-[150px] border-b-[100px] border-l-transparent border-r-transparent border-b-primary"
                style={{
                  transformOrigin: "bottom center",
                  transition: "transform 1s ease-in-out",
                  transform: isEnvelopeOpen ? "rotateX(180deg)" : "rotateX(0deg)",
                }}
              ></div>
              <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[150px] border-r-[150px] border-t-[100px] border-l-transparent border-r-transparent border-t-secondary"></div>
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[100px] border-b-[100px] border-l-[150px] border-t-transparent border-b-transparent border-l-accent"></div>
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[100px] border-b-[100px] border-r-[150px] border-t-transparent border-b-transparent border-r-accent"></div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 z-20 text-primary hover:text-primary-foreground hover:bg-primary/80"
              onClick={handleMusicToggle}
            >
              {isMusicPlaying ? <VolumeX /> : <Music />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
