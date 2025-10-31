import { MetricsBar } from "../MetricsBar";

export default function MetricsBarExample() {
  const sampleMetrics = {
    intentSimilarity: 97,
    lexicalDensity: 52,
    polysemyEntropy: 28,
    gradeLevel: 12,
    targetGradeLevel: 12,
    citationConfidence: 91,
    inclusiveLanguagePass: true,
  };

  return <MetricsBar metrics={sampleMetrics} />;
}
