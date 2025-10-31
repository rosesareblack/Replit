import { useState } from "react";
import { AIChatDrawer } from "../AIChatDrawer";
import { Button } from "@/components/ui/button";

export default function AIChatDrawerExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative h-screen">
      <Button onClick={() => setIsOpen(true)} className="m-4">
        Open AI Chat
      </Button>
      <AIChatDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
