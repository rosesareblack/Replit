import { IntentDialControl } from "../IntentDialControl";

export default function IntentDialControlExample() {
  return (
    <div className="p-8 max-w-md">
      <IntentDialControl onModeChange={(mode) => console.log("Mode:", mode)} />
    </div>
  );
}
