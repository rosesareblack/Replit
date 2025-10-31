import { useState } from "react";
import { CommandPalette } from "../CommandPalette";
import { Button } from "@/components/ui/button";

export default function CommandPaletteExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Command Palette (⌘K)</Button>
      <CommandPalette isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
