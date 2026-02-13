"use client";

import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";

export const GlowingButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
         <Button
            ref={ref}
            className={cn(
                "relative w-full h-14 sm:h-16 text-base sm:text-lg flex items-center justify-center gap-2",
                "bg-background text-foreground hover:bg-background/80",
                "border-2 border-primary/50",
                "shadow-lg shadow-primary/20 hover:shadow-primary/40",
                "transition-all duration-300 transform group-hover:scale-105",
                className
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
