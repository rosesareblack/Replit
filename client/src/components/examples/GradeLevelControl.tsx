import { GradeLevelControl } from "../GradeLevelControl";

export default function GradeLevelControlExample() {
  return (
    <div className="p-8 max-w-md">
      <GradeLevelControl
        currentLevel={13.2}
        targetLevel={12}
        onTargetChange={(level) => console.log("Target grade:", level)}
      />
    </div>
  );
}
