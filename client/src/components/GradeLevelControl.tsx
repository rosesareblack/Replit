import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Minus, Plus, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface GradeLevelControlProps {
  currentLevel: number;
  targetLevel?: number;
  onTargetChange?: (level: number) => void;
}

export function GradeLevelControl({ currentLevel, targetLevel, onTargetChange }: GradeLevelControlProps) {
  const [target, setTarget] = useState(targetLevel || 12);

  const handleTargetChange = (newTarget: number) => {
    const clamped = Math.max(5, Math.min(18, newTarget));
    setTarget(clamped);
    onTargetChange?.(clamped);
  };

  const isOverTarget = currentLevel > target + 0.5;
  const isUnderTarget = currentLevel < target - 0.5;
  const isOnTarget = !isOverTarget && !isUnderTarget;

  return (
    <div className="space-y-4" data-testid="control-grade-level">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Target Reading Level</Label>
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            className="h-9 w-9 hover-elevate active-elevate-2"
            onClick={() => handleTargetChange(target - 1)}
            data-testid="button-decrease-grade"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            value={target}
            onChange={(e) => handleTargetChange(parseInt(e.target.value) || 12)}
            className="text-center font-mono text-lg w-20"
            min={5}
            max={18}
            data-testid="input-target-grade"
          />
          <Button
            size="icon"
            variant="outline"
            className="h-9 w-9 hover-elevate active-elevate-2"
            onClick={() => handleTargetChange(target + 1)}
            data-testid="button-increase-grade"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground ml-2">Grade {target}</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm">Current Level</Label>
          <span className={`text-sm font-mono font-semibold ${
            isOnTarget ? "text-green-600 dark:text-green-400" :
            isOverTarget ? "text-red-600 dark:text-red-400" :
            "text-amber-600 dark:text-amber-400"
          }`}>
            {currentLevel.toFixed(1)}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              isOnTarget ? "bg-green-500" :
              isOverTarget ? "bg-red-500" :
              "bg-amber-500"
            }`}
            style={{ width: `${Math.min(100, (currentLevel / 18) * 100)}%` }}
          />
        </div>
      </div>

      {isOverTarget && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">
            Text is too complex for target grade level. Click underlined sentences to simplify.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
