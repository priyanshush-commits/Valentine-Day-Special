"use client";

import { useState, useEffect } from "react";
import { Heart, Palette, Mail, BarChart, Gift } from "lucide-react";

import { LoadingScreen } from "@/components/valentines/LoadingScreen";
import { FloatingHearts } from "@/components/valentines/FloatingHearts";
import { CursorTrail } from "@/components/valentines/CursorTrail";
import { TypingSubtitle } from "@/components/valentines/TypingSubtitle";
import { GlowingButton } from "@/components/valentines/GlowingButton";
import { ValentineWeekModal } from "@/components/valentines/ValentineWeekModal";
import { LoveLetterModal } from "@/components/valentines/LoveLetterModal";
import { LoveMeterModal } from "@/components/valentines/LoveMeterModal";
import { SurpriseModal } from "@/components/valentines/SurpriseModal";
import { ThemeMenu } from "@/components/valentines/ThemeMenu";
import { useTheme } from "@/providers/ThemeProvider";

type ModalType = "week" | "letter" | "meter" | "surprise" | null;

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const [parallaxStyle, setParallaxStyle] = useState({});

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const x = (clientX / window.innerWidth - 0.5) * -40;
      const y = (clientY / window.innerHeight - 0.5) * -30;
      setParallaxStyle({
        transform: `translate(${x}px, ${y}px) scale(1.1)`,
        transition: 'transform 0.1s ease-out',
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
      <LoadingScreen isLoading={loading} />
      <FloatingHearts />
      <CursorTrail />

      <main className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        <div
          className="relative text-center flex flex-col items-center justify-center transition-opacity duration-1000"
          style={{ opacity: loading ? 0 : 1 }}
        >
          <div style={parallaxStyle} className="absolute inset-0"></div>
          <h1
            className="text-5xl sm:text-7xl md:text-8xl font-headline font-bold text-primary text-glow heartbeat"
            style={{ animationDelay: '1s' }}
          >
            Happy Valentine’s Day
            <span className="text-destructive animate-ping inline-block ml-2">❤️</span>
          </h1>
          <TypingSubtitle />

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6 max-w-4xl mx-auto fade-in" style={{ animationDelay: '1.5s' }}>
            <ThemeMenu>
              <GlowingButton aria-label="Change Theme">
                <Palette className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="hidden md:inline">Theme</span>
              </GlowingButton>
            </ThemeMenu>

            <GlowingButton onClick={() => setActiveModal("week")} aria-label="Open Valentine Week">
              <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden md:inline">Week</span>
            </GlowingButton>

            <GlowingButton onClick={() => setActiveModal("letter")} aria-label="Open Love Letter">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden md:inline">Letter</span>
            </GlowingButton>

            <GlowingButton onClick={() => setActiveModal("meter")} aria-label="Open Love Meter">
              <BarChart className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden md:inline">Meter</span>
            </GlowingButton>

            <GlowingButton onClick={() => setActiveModal("surprise")} aria-label="Open Surprise" className="col-span-2 sm:col-span-1">
              <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden md:inline">Surprise</span>
            </GlowingButton>
          </div>
        </div>
      </main>

      <ValentineWeekModal isOpen={activeModal === "week"} onClose={() => setActiveModal(null)} />
      <LoveLetterModal isOpen={activeModal === "letter"} onClose={() => setActiveModal(null)} />
      <LoveMeterModal isOpen={activeModal === "meter"} onClose={() => setActiveModal(null)} />
      <SurpriseModal isOpen={activeModal === "surprise"} onClose={() => setActiveModal(null)} />
    </>
  );
}
