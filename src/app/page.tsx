"use client";

import { useState, useEffect } from "react";
import { Sparkles, Quote, Rocket, Palette, Clock, Heart } from "lucide-react";

import { LoadingScreen } from "@/components/valentines/LoadingScreen";
import { CosmicObjects } from "@/components/valentines/FloatingHearts";
import { CursorTrail } from "@/components/valentines/CursorTrail";
import { TypingSubtitle } from "@/components/valentines/TypingSubtitle";
import { GlowingButton } from "@/components/valentines/GlowingButton";
import { GalaxyWeekModal } from "@/components/valentines/ValentineWeekModal";
import { CosmicLoveLetterModal } from "@/components/valentines/LoveLetterModal";
import { SupernovaModal } from "@/components/valentines/SurpriseModal";
import { ThemeMenu } from "@/components/valentines/ThemeMenu";
import { TimeCapsuleModal } from "@/components/valentines/TimeCapsuleModal";
import { ILoveYouModal } from "@/components/valentines/ILoveYouModal";

type ModalType = "week" | "letter" | "supernova" | "time-capsule" | "love" | null;

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const [parallaxStyle, setParallaxStyle] = useState({});

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const x = (clientX / window.innerWidth - 0.5) * -50;
      const y = (clientY / window.innerHeight - 0.5) * -40;
      setParallaxStyle({
        transform: `translate3d(${x}px, ${y}px, 0) scale(1.1)`,
        transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      });
    };

    if (!loading) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [loading]);

  if (!isMounted) {
    return <LoadingScreen />;
  }

  return (
    <>
      <div className="shooting-star" style={{ animationDelay: '0s' }} />
      <div className="shooting-star" style={{ top: '20%', animationDelay: '5s', animationDuration: '10s' }} />
      <div className="shooting-star" style={{ top: '80%', animationDelay: '12s', animationDuration: '8s' }} />

      <LoadingScreen isLoading={loading} />
      <CosmicObjects />
      <CursorTrail />

      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        <div
          className="relative text-center flex flex-col items-center justify-center transition-opacity duration-1000"
          style={{ opacity: loading ? 0 : 1 }}
        >
          <div style={parallaxStyle} className="absolute inset-0 bg-no-repeat bg-center bg-cover" />
          
          <h1
            className="text-5xl sm:text-7xl md:text-8xl font-headline font-bold text-primary text-glow heartbeat"
            style={{ animationDelay: '1s' }}
          >
            You Are My Universe
            <span className="text-destructive animate-ping inline-block ml-2 text-3xl sm:text-5xl">❤️</span>
          </h1>
          <TypingSubtitle />

          <div className="mt-12 flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto fade-in" style={{ animationDelay: '1.5s' }}>
            <ThemeMenu>
              <GlowingButton aria-label="Change Theme">
                <Palette className="w-6 h-6 sm:w-8 sm:h-8" />
                <span className="hidden md:inline">Theme</span>
              </GlowingButton>
            </ThemeMenu>

            <GlowingButton onClick={() => setActiveModal("week")} aria-label="Open Galaxy Week">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="hidden md:inline">Galaxy Week</span>
            </GlowingButton>

            <GlowingButton onClick={() => setActiveModal("letter")} aria-label="Open Cosmic Letter">
              <Quote className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="hidden md:inline">Cosmic Letter</span>
            </GlowingButton>
            
            <GlowingButton onClick={() => setActiveModal("time-capsule")} aria-label="Open Time Capsule">
              <Clock className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="hidden md:inline">Time Capsule</span>
            </GlowingButton>
            
            <GlowingButton onClick={() => setActiveModal("love")} aria-label="Say I Love You">
              <Heart className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="hidden md:inline">I Love You</span>
            </GlowingButton>

            <GlowingButton onClick={() => setActiveModal("supernova")} aria-label="Open Supernova Surprise">
              <Rocket className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="hidden md:inline">Supernova</span>
            </GlowingButton>
          </div>
        </div>
      </main>

      <GalaxyWeekModal isOpen={activeModal === "week"} onClose={() => setActiveModal(null)} />
      <CosmicLoveLetterModal isOpen={activeModal === "letter"} onClose={() => setActiveModal(null)} />
      <SupernovaModal isOpen={activeModal === "supernova"} onClose={() => setActiveModal(null)} />
      <TimeCapsuleModal isOpen={activeModal === "time-capsule"} onClose={() => setActiveModal(null)} />
      <ILoveYouModal isOpen={activeModal === "love"} onClose={() => setActiveModal(null)} />
    </>
  );
}
