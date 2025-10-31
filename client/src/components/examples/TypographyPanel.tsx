import { TypographyPanel } from "../TypographyPanel";

export default function TypographyPanelExample() {
  return (
    <div className="flex justify-end h-screen">
      <TypographyPanel onSettingsChange={(settings) => console.log("Settings:", settings)} />
    </div>
  );
}
