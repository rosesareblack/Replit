import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";

type IntentMode = "casual" | "formal" | "technical" | "persuasive";

const intentModes: { value: IntentMode; label: string; description: string }[] = [
  { value: "casual", label: "Casual", description: "Friendly and conversational" },
  { value: "formal", label: "Formal", description: "Professional and polished" },
  { value: "technical", label: "Technical", description: "Precise and detailed" },
  { value: "persuasive", label: "Persuasive", description: "Compelling and convincing" },
];

interface IntentDialControlProps {
  onModeChange?: (mode: IntentMode) => void;
}

export function IntentDialControl({ onModeChange }: IntentDialControlProps) {
  const [selectedMode, setSelectedMode] = useState<IntentMode>("formal");
  const [similarity, setSimilarity] = useState(97);

  const handleModeChange = (mode: IntentMode) => {
    setSelectedMode(mode);
    onModeChange?.(mode);
    console.log("Intent mode changed to:", mode);
  };

  return (
    <div className="space-y-4" data-testid="control-intent-dial">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Writing Tone</Label>
        <div className="grid grid-cols-2 gap-2">
          {intentModes.map((mode) => (
            <button
              key={mode.value}
              onClick={() => handleModeChange(mode.value)}
              className={`p-3 rounded-md border text-left transition-all hover-elevate active-elevate-2 ${
                selectedMode === mode.value
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border bg-card"
              }`}
              data-testid={`button-intent-${mode.value}`}
            >
              <div className="font-medium text-sm">{mode.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{mode.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Intent Similarity</Label>
          <Badge variant="secondary" className="font-mono">
            {similarity}%
          </Badge>
        </div>
        <Slider
          value={[similarity]}
          onValueChange={(value) => setSimilarity(value[0])}
          max={100}
          step={1}
          className="w-full"
          data-testid="slider-similarity"
        />
        <p className="text-xs text-muted-foreground">
          How closely the rewrite matches your original intent
        </p>
      </div>
    </div>
  );
}
