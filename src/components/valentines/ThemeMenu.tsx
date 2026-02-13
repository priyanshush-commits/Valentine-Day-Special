"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme, type Theme } from "@/providers/ThemeProvider";

const themes: { name: string; id: Theme }[] = [
  { name: "Soft Pink Romance", id: "soft-pink-romance" },
  { name: "Dark Love Night", id: "dark-love-night" },
  { name: "Royal Purple Glow", id: "royal-purple-glow" },
  { name: "Passion Red", id: "passion-red" },
];

export function ThemeMenu({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent className="glassmorphism w-56">
        {themes.map((theme) => (
          <DropdownMenuItem key={theme.id} onClick={() => setTheme(theme.id)}>
            {theme.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
