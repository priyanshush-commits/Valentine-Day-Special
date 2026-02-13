"use client";

import { useState, useEffect } from "react";

const text = "In this infinite galaxy, I choose you...";

export const TypingSubtitle = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(intervalId);
      }
    }, 100);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <p
      className="mt-4 text-lg sm:text-xl md:text-2xl text-foreground/80 font-headline h-8"
      style={{ animationDelay: '1.2s' }}
    >
      {displayedText}
      <span
        className={`inline-block w-1 h-6 bg-foreground/80 ml-1 transition-opacity duration-500 ${
          isTyping ? "animate-pulse" : "opacity-0"
        }`}
      ></span>
    </p>
  );
};
