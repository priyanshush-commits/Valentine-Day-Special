"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const valentineDays = [
  {
    day: "Rose Nebula",
    emoji: "🌹",
    message: "A universe of beauty, just like a rose.",
    fullMessage:
      "In the cosmos of my heart, you are the most radiant rose, each petal a star, each thought of you a galaxy.",
  },
  {
    day: "Proposal Black Hole",
    emoji: "💍",
    message: "My love for you is an inescapable gravity.",
    fullMessage:
      "Let's merge our worlds into a single, brilliant galaxy. Will you be the constant star in my sky?",
  },
  {
    day: "Chocolate Asteroids",
    emoji: "🍫",
    message: "Life with you is sweeter than a meteor shower of chocolate.",
    fullMessage:
      "You sweeten my universe. Each moment with you is a delicious discovery, sweeter than any cosmic dust or chocolate asteroid.",
  },
  {
    day: "Teddy Bear Star",
    emoji: "🧸",
    message: "A cosmic hug to my favorite star.",
    fullMessage:
      "In the vastness of space, you are my cozy constellation, my warm and cuddly teddy bear star. Your hugs are my favorite nebula.",
  },
  {
    day: "Promise Supernova",
    emoji: "🤝",
    message: "I promise to love you across all galaxies and dimensions.",
    fullMessage:
      "I promise to be your gravity when you feel adrift, to be your light in the darkness, and to love you with the fire of a supernova, forever.",
  },
  {
    day: "Hug Constellation",
    emoji: "🤗",
    message: "Lost in the constellation of your embrace.",
    fullMessage:
      "Your embrace is my favorite constellation, a place where I feel perfectly aligned and infinitely safe. Let me stay here forever.",
  },
  {
    day: "Kiss Comet",
    emoji: "💋",
    message: "Your kiss travels through my heart like a comet.",
    fullMessage:
      "Every kiss from you is a comet streaking across my soul, leaving a trail of stardust and light that brightens my entire existence.",
  },
];

interface GalaxyWeekModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const numberWithinRange = (number: number, min: number, max: number): number =>
  Math.min(Math.max(number, min), max);

export const GalaxyWeekModal = ({ isOpen, onClose }: GalaxyWeekModalProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [dayData, setDayData] = useState(valentineDays[0]);
  const [tweenValues, setTweenValues] = useState<number[]>([]);

  const onScroll = useCallback(() => {
    if (!api) return;

    const engine = api.internalEngine();
    if (!engine) return;

    const scrollSnaps = api.scrollSnapList();
    const scrollBodySize = engine.scrollBody.size;

    const tweenFactors = scrollSnaps.map((scrollSnap) => {
      let diffToTarget = scrollSnap - engine.location.get();
      const isLooping = engine.options.loop;

      if (isLooping) {
        engine.slideLooper.loopPoints.forEach((loopItem) => {
          const target = loopItem.target();
          if (scrollSnap === loopItem.snap && target !== 0) {
            const sign = Math.sign(target);
            if (sign === -1) {
              diffToTarget =
                scrollSnap - (engine.location.get() - scrollBodySize);
            }
            if (sign === 1) {
              diffToTarget =
                scrollSnap - (engine.location.get() + scrollBodySize);
            }
          }
        });
      }

      if (scrollBodySize === 0) {
        return diffToTarget === 0 ? 1 : 0;
      }
      
      const tweenValue =
        1 - Math.abs(diffToTarget / (scrollBodySize / 2));
      return numberWithinRange(tweenValue, 0, 1);
    });
    setTweenValues(tweenFactors);
  }, [api]);

  useEffect(() => {
    if (!api) return;

    if (!isOpen) {
      api.scrollTo(0, true);
    }

    onScroll();
    setCurrent(api.selectedScrollSnap());
    setDayData(valentineDays[api.selectedScrollSnap()]);

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
      setDayData(valentineDays[api.selectedScrollSnap()]);
      onScroll();
    };

    api.on("select", onSelect);
    api.on("scroll", onScroll);
    api.on("resize", onScroll);

    return () => {
      api.off("select", onSelect);
      api.off("scroll", onScroll);
      api.off("resize", onScroll);
    };
  }, [api, isOpen, onScroll]);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="glassmorphism max-w-md w-full p-0 border-none overflow-hidden">
        <Carousel
          setApi={setApi}
          className="w-full overflow-hidden"
          opts={{
            loop: true,
          }}
        >
          <CarouselContent className="-ml-4 h-full">
            {valentineDays.map((day, index) => (
              <CarouselItem
                key={index}
                className="pl-4 basis-full"
                style={{
                  ...(tweenValues.length && {
                    opacity: tweenValues[index],
                    transform: `scale(${tweenValues[index] * 0.15 + 0.85})`,
                    filter: `blur(${(1 - tweenValues[index]) * 4}px)`,
                  }),
                }}
              >
                <div className="relative w-full aspect-square overflow-hidden flex items-center justify-center p-8">
                  <p className="font-alegreya text-xl text-center text-foreground text-glow leading-relaxed">
                    {day.fullMessage}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div
                    className={cn(
                      "absolute inset-0 ring-4 ring-primary/30 ring-inset transition-opacity duration-500",
                      current === index
                        ? "opacity-100 animate-pulse"
                        : "opacity-0"
                    )}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="p-6 pt-4 text-center -mt-24 sm:-mt-20 relative z-20">
          <DialogHeader>
            <DialogTitle className="text-3xl text-foreground font-headline flex items-center justify-center gap-2 text-glow">
              {dayData.emoji} {dayData.day}
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-foreground h-10">{dayData.message}</p>
          <div className="flex justify-between items-center mt-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full"
            >
              <ChevronLeft />
            </Button>
            <div className="flex gap-1.5">
              {valentineDays.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={cn(
                    "w-2 h-2 rounded-full bg-foreground/50 transition-all",
                    {
                      "bg-primary w-4 ring-2 ring-primary/50": current === index,
                    }
                  )}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollNext}
              className="rounded-full"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
