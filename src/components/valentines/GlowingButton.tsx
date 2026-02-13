"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";

export const GlowingButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cn("relative group", className)}>
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-[cosmic-pulse_4s_ease-in-out_infinite]"></div>
         <Button
            ref={ref}
            className={cn(
                "relative w-24 h-24 sm:w-28 sm:h-28 text-sm flex flex-col items-center justify-center gap-1 rounded-full",
                "bg-background/80 text-foreground hover:bg-background/90",
                "border-2 border-primary/30",
                "shadow-lg shadow-primary/20 hover:shadow-primary/40",
                "transition-all duration-300 transform group-hover:scale-105 group-active:scale-100"
            )}
            {...props}
        >
            {children}
        </Button>
      </div>
    );
  }
);

GlowingButton.displayName = "GlowingButton";
