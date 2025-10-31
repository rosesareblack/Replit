import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";

interface TypographySettings {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  ligatures: boolean;
}

interface TypographyPanelProps {
  onSettingsChange?: (settings: TypographySettings) => void;
}

export function TypographyPanel({ onSettingsChange }: TypographyPanelProps) {
  const [settings, setSettings] = useState<TypographySettings>({
    fontFamily: "Inter",
    fontSize: 16,
    lineHeight: 1.625,
    letterSpacing: 0,
    ligatures: true,
  });

  const updateSetting = <K extends keyof TypographySettings>(
    key: K,
    value: TypographySettings[K]
  ) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange?.(newSettings);
  };

  return (
    <div className="w-[320px] bg-card border-l border-card-border p-4 space-y-6" data-testid="panel-typography">
      <div>
        <h3 className="text-sm font-semibold mb-4">Typography Controls</h3>
        <Tabs defaultValue="font" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="font" data-testid="tab-font">Font</TabsTrigger>
            <TabsTrigger value="spacing" data-testid="tab-spacing">Spacing</TabsTrigger>
            <TabsTrigger value="advanced" data-testid="tab-advanced">Advanced</TabsTrigger>
          </TabsList>

          <TabsContent value="font" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label className="text-sm">Font Family</Label>
              <Select
                value={settings.fontFamily}
                onValueChange={(value) => updateSetting("fontFamily", value)}
              >
                <SelectTrigger data-testid="select-font-family">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inter">Inter</SelectItem>
                  <SelectItem value="Merriweather">Merriweather</SelectItem>
                  <SelectItem value="EB Garamond">EB Garamond</SelectItem>
                  <SelectItem value="Lato">Lato</SelectItem>
                  <SelectItem value="Source Sans">Source Sans</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Font Size</Label>
                <span className="text-xs text-muted-foreground">{settings.fontSize}px</span>
              </div>
              <Slider
                value={[settings.fontSize]}
                onValueChange={(value) => updateSetting("fontSize", value[0])}
                min={12}
                max={24}
                step={1}
                data-testid="slider-font-size"
              />
            </div>
          </TabsContent>

          <TabsContent value="spacing" className="space-y-4 mt-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Line Height</Label>
                <span className="text-xs text-muted-foreground">{settings.lineHeight.toFixed(2)}</span>
              </div>
              <Slider
                value={[settings.lineHeight * 100]}
                onValueChange={(value) => updateSetting("lineHeight", value[0] / 100)}
                min={100}
                max={250}
                step={5}
                data-testid="slider-line-height"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Letter Spacing</Label>
                <span className="text-xs text-muted-foreground">{settings.letterSpacing.toFixed(3)}em</span>
              </div>
              <Slider
                value={[(settings.letterSpacing + 0.05) * 1000]}
                onValueChange={(value) => updateSetting("letterSpacing", (value[0] / 1000) - 0.05)}
                min={0}
                max={100}
                step={1}
                data-testid="slider-letter-spacing"
              />
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4 mt-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Ligatures</Label>
              <Switch
                checked={settings.ligatures}
                onCheckedChange={(value) => updateSetting("ligatures", value)}
                data-testid="switch-ligatures"
              />
            </div>

            <div className="p-3 bg-muted rounded-md">
              <p className="text-xs text-muted-foreground mb-2">Preview</p>
              <p
                className="text-sm"
                style={{
                  fontFamily: settings.fontFamily,
                  fontSize: `${settings.fontSize}px`,
                  lineHeight: settings.lineHeight,
                  letterSpacing: `${settings.letterSpacing}em`,
                  fontFeatureSettings: settings.ligatures ? '"liga" 1' : '"liga" 0',
                }}
              >
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
