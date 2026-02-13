"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { X, Music, VolumeX } from "lucide-react";
import * as Tone from "tone";

const valentineDays = [
  { day: "Rose Day", emoji: "🌹", angle: 0 },
  { day: "Propose Day", emoji: "💍", angle: 45 },
  { day: "Chocolate Day", emoji: "🍫", angle: 90 },
  { day: "Teddy Day", emoji: "🧸", angle: 135 },
  { day: "Promise Day", emoji: "🤞", angle: 180 },
  { day: "Hug Day", emoji: "🤗", angle: 225 },
  { day: "Kiss Day", emoji: "😘", angle: 270 },
  { day: "Valentine’s Day", emoji: "❤️", angle: 315 },
];

const loveLetters: { [key: string]: string } = {
    "Rose Day": "My dearest,\n\nLike a single rose in a galaxy of stars, your beauty is unique and breathtaking. You've colored my universe with love.\n\nForever yours,",
    "Propose Day": "My love,\n\nI don't need a diamond ring to know you're my forever. My heart proposed to yours the day we met. And every day since, it says 'yes'.\n\nAll my love,",
    "Chocolate Day": "My Sweetheart,\n\nLife with you is sweeter than the finest chocolates in the cosmos. Every moment is a delicious treat I savor.\n\nYours sweetly,",
    "Teddy Day": "My Cuddle Bear,\n\nIn your arms is my favorite place to be, my safe harbor in the vast universe. You're my comfort and my joy.\n\nWith all my hugs,",
    "Promise Day": "My Everything,\n\nI promise to be your star, guiding you through the dark. I promise to be your gravity, always pulling you close. I promise to love you, always.\n\nWith all my heart,",
    "Hug Day": "My love,\n\nA hug from you feels like coming home. It's a silent way of saying 'you matter to me' and it's my favorite conversation.\n\nWarmly,",
    "Kiss Day": "My Darling,\n\nYour kiss is a spark that ignites a supernova in my soul. It's a language that speaks of love without a single word.\n\nKisses,",
    "Valentine’s Day": "My Valentine,\n\nYou are not just my valentine, you are my sun, my moon, and all my stars. My love for you is as infinite as the universe itself. I love you.\n\nEternally yours,"
};

const FloatingHeart = ({ style }: { style: React.CSSProperties }) => (
  <div className="floating-heart" style={style}>
    💖
  </div>
);

const LoveLetterModal = ({
  day,
  onClose,
}: {
  day: { day: string; emoji: string } | null;
  onClose: () => void;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isMusicPlaying, setMusicPlaying] = useState(false);
  const synthRef = useRef<Tone.Synth | null>(null);
  const melodyRef = useRef<Tone.Sequence | null>(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined' && !synthRef.current) {
        synthRef.current = new Tone.Synth({
            oscillator: { type: "fmsine" },
            envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.8 },
        }).toDestination();
        synthRef.current.volume.value = -12;
    }
    
    return () => {
        if (Tone.Transport.state === 'started') {
            Tone.Transport.stop();
            Tone.Transport.cancel();
        }
        melodyRef.current?.dispose();
        synthRef.current?.dispose();
    }
  }, []);


  useEffect(() => {
    if (day) {
      let i = 0;
      const text = loveLetters[day.day] || "I love you more than words can say.";
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    } else {
        setDisplayedText("");
        if(isMusicPlaying) {
            Tone.Transport.pause();
            setMusicPlaying(false);
        }
    }
  }, [day, isMusicPlaying]);

  const handleMusicToggle = async () => {
    if(!synthRef.current) return;
    await Tone.start();
    if (isMusicPlaying) {
      Tone.Transport.pause();
    } else {
      if (Tone.Transport.state !== 'started') {
        melodyRef.current = new Tone.Sequence((time, note) => {
          synthRef.current?.triggerAttackRelease(note, "8n", time);
        }, ["C4", ["E4", "G4"], "C5", ["E5", "G4"], "A4", "G4", "E4", "D4"]);
        melodyRef.current.loop = true;
        melodyRef.current.start(0);
        Tone.Transport.start();
      } else {
        Tone.Transport.start();
      }
    }
    setMusicPlaying(!isMusicPlaying);
  };
  
  if (!day) return null;

  return (
    <Dialog open={!!day} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="glassmorphism p-8 max-w-lg w-full flex flex-col items-center justify-center">
        <DialogTitle className="sr-only">A letter for {day.day}</DialogTitle>
        <div className="w-full h-full relative">
            <h2 className="text-3xl font-great-vibes text-primary text-glow text-center mb-4">{day.day}</h2>
            <div className="font-alegreya text-lg text-foreground whitespace-pre-wrap leading-relaxed h-64 overflow-y-auto p-4 border border-primary/20 rounded-lg">
                {displayedText}
            </div>
            <div className="absolute top-0 right-0 flex gap-2">
                <Button variant="ghost" size="icon" onClick={handleMusicToggle} className="text-primary hover:text-primary-foreground hover:bg-primary/80 rounded-full">
                    {isMusicPlaying ? <VolumeX /> : <Music />}
                </Button>
                <Button variant="ghost" size="icon" onClick={onClose} className="text-primary hover:text-primary-foreground hover:bg-primary/80 rounded-full">
                    <X />
                </Button>
            </div>
             <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-primary animate-float-cosmic text-lg"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDuration: `${Math.random() * 15 + 10}s`,
                            animationDelay: `${Math.random() * 10}s`,
                            opacity: Math.random() * 0.4 + 0.2
                        }}
                    >
                        ❤️
                    </div>
                ))}
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};


export const ValentineWeek = () => {
  const [isWeekOpen, setWeekOpen] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; style: React.CSSProperties }[]>([]);
  const [selectedDay, setSelectedDay] = useState<{ day: string; emoji: string } | null>(null);

  const [rotation, setRotation] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startAngleRef = useRef(0);
  const startRotationRef = useRef(0);
  const lastAngleRef = useRef(0);
  const lastTimeRef = useRef(0);
  const animationFrameRef = useRef<number>();

  const getAngle = useCallback((x: number, y: number) => {
    if (!containerRef.current) return 0;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.atan2(y - centerY, x - centerX) * (180 / Math.PI);
  }, []);

  const inertia = useCallback(() => {
    if (Math.abs(velocityRef.current) < 0.05) {
      velocityRef.current = 0;
      return;
    }

    setRotation((prev) => prev + velocityRef.current);
    velocityRef.current *= 0.95; // Damping factor

    animationFrameRef.current = requestAnimationFrame(inertia);
  }, []);

  const handleDragEnd = useCallback(() => {
    isDraggingRef.current = false;
    window.removeEventListener('mousemove', handleDragMove);
    window.removeEventListener('touchmove', handleDragMove);
    window.removeEventListener('mouseup', handleDragEnd);
    window.removeEventListener('touchend', handleDragEnd);

    if (Math.abs(velocityRef.current) > 0.1) {
      animationFrameRef.current = requestAnimationFrame(inertia);
    }
  }, [inertia]);

  const handleDragMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDraggingRef.current) return;
    e.preventDefault();
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const currentAngle = getAngle(clientX, clientY);
    let angleDiff = currentAngle - startAngleRef.current;

    const now = Date.now();
    const dt = now - lastTimeRef.current;
    if (dt > 10) { // Only update velocity if enough time has passed
        let angularChange = currentAngle - lastAngleRef.current;
        if (angularChange > 180) angularChange -= 360;
        if (angularChange < -180) angularChange += 360;
        
        velocityRef.current = (0.2 * angularChange) + (0.8 * velocityRef.current); // Smoothed velocity
        lastTimeRef.current = now;
        lastAngleRef.current = currentAngle;
    }
    
    setRotation(startRotationRef.current + angleDiff);
  }, [getAngle]);

  const handleDragStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    
    isDraggingRef.current = true;
    const clientX = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0].clientX : e.nativeEvent.clientX;
    const clientY = 'touches' in e.nativeEvent ? e.nativeEvent.touches[0].clientY : e.nativeEvent.clientY;
    
    startAngleRef.current = getAngle(clientX, clientY);
    startRotationRef.current = rotation;
    velocityRef.current = 0;
    lastTimeRef.current = Date.now();
    lastAngleRef.current = startAngleRef.current;
    
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('touchmove', handleDragMove, { passive: false });
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchend', handleDragEnd);
  }, [getAngle, rotation, handleDragMove, handleDragEnd]);


  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setWeekOpen(true);
  };

  const handleButtonHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newHearts = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      style: {
        left: `${Math.random() * rect.width}px`,
        top: `${Math.random() * rect.height}px`,
      },
    }));
    setHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      setHearts((prev) =>
        prev.filter((h) => !newHearts.find((nh) => nh.id === h.id))
      );
    }, 1000);
  };

  const orbitRadius = "clamp(150px, 30vw, 250px)";
  const orbitRadiusMobile = "clamp(120px, 40vw, 180px)";


  return (
    <>
      <div className="mt-16 text-center">
        <Button
          onClick={handleButtonClick}
          onMouseEnter={handleButtonHover}
          className="valentines-glow-button relative rounded-full px-8 py-6 text-xl font-bold text-white transition-transform duration-300"
        >
          Open Valentine Week 💖
          <div className="floating-hearts-container">
            {hearts.map((heart) => (
              <FloatingHeart key={heart.id} style={heart.style} />
            ))}
          </div>
        </Button>
      </div>

      <Dialog open={isWeekOpen} onOpenChange={setWeekOpen}>
        <DialogContent className="glassmorphism max-w-none w-screen h-screen flex items-center justify-center p-0 border-none bg-background/50 backdrop-blur-md cursor-grab active:cursor-grabbing">
            <DialogTitle className="sr-only">Valentine Week</DialogTitle>
            <div 
                ref={containerRef}
                className="orbit-container"
                onMouseDown={handleDragStart}
                onTouchStart={handleDragStart}
            >
                <div 
                    className="orbit-path hidden md:block" 
                    style={{ 
                        width: `calc(${orbitRadius} * 2)`, 
                        height: `calc(${orbitRadius} * 2)` 
                    }}
                />
                 <div 
                    className="orbit-path md:hidden" 
                    style={{ 
                        width: `calc(${orbitRadiusMobile} * 2)`, 
                        height: `calc(${orbitRadiusMobile} * 2)` 
                    }}
                />
                
                {valentineDays.map(({ day, emoji, angle }) => {
                    const totalRotation = angle + rotation;
                    const positionStyle: React.CSSProperties = {
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${totalRotation}deg) translate(var(--radius)) rotate(-${totalRotation}deg) translate(-50%, -50%)`,
                        transition: isDraggingRef.current ? 'none' : 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    };

                    return (
                        <div key={day}>
                            <div className="md:hidden h-24 w-24" style={{'--radius': orbitRadiusMobile, ...positionStyle} as React.CSSProperties}>
                                <Button
                                  onClick={() => setSelectedDay({ day, emoji })}
                                  className="group w-full h-full rounded-full flex flex-col items-center justify-center p-1 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-primary/30 hover:shadow-primary/50"
                                  style={{ background: 'radial-gradient(circle, hsla(var(--primary-hsl)/0.7), hsla(var(--accent-hsl)/0.7))'}}
                                >
                                      <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-primary group-hover:animate-[cosmic-pulse_2s_infinite]"></div>
                                      <span className="text-3xl drop-shadow-lg">{emoji}</span>
                                      <span className="text-[10px] text-white font-bold mt-1 tracking-tight text-center">{day}</span>
                                </Button>
                            </div>
                            <div className="hidden md:block h-32 w-32" style={{'--radius': orbitRadius, ...positionStyle} as React.CSSProperties}>
                                 <Button
                                  onClick={() => setSelectedDay({ day, emoji })}
                                  className="group w-full h-full rounded-full flex flex-col items-center justify-center p-2 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-primary/30 hover:shadow-primary/50"
                                  style={{ background: 'radial-gradient(circle, hsla(var(--primary-hsl)/0.7), hsla(var(--accent-hsl)/0.7))'}}
                                >
                                      <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-primary group-hover:animate-[cosmic-pulse_2s_infinite]"></div>
                                      <span className="text-5xl drop-shadow-lg">{emoji}</span>
                                      <span className="text-sm text-white font-bold mt-2">{day}</span>
                                </Button>
                            </div>
                        </div>
                    )
                })}
            </div>
             <Button
                variant="ghost"
                size="icon"
                onClick={() => setWeekOpen(false)}
                className="absolute top-4 right-4 text-primary bg-background/50 hover:text-primary-foreground hover:bg-primary/80 rounded-full z-50"
              >
                <X />
              </Button>
        </DialogContent>
      </Dialog>
      <LoveLetterModal day={selectedDay} onClose={() => setSelectedDay(null)} />
    </>
  );
};
