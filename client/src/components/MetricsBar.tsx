import { Badge } from "@/components/ui/badge";
import { Check, AlertTriangle, X } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MetricData {
  label: string;
  value: number;
  target?: number;
  status: "good" | "warning" | "critical";
  description: string;
}

interface MetricsBarProps {
  metrics: {
    intentSimilarity: number;
    lexicalDensity: number;
    polysemyEntropy: number;
    gradeLevel: number;
    targetGradeLevel?: number;
    citationConfidence: number;
    inclusiveLanguagePass: boolean;
  };
}

export function MetricsBar({ metrics }: MetricsBarProps) {
  const metricsList: MetricData[] = [
    {
      label: "Intent",
      value: metrics.intentSimilarity,
      status: metrics.intentSimilarity >= 96 ? "good" : metrics.intentSimilarity >= 90 ? "warning" : "critical",
      description: `Semantic similarity to your intent: ${metrics.intentSimilarity}%`,
    },
    {
      label: "Density",
      value: metrics.lexicalDensity,
      status: metrics.lexicalDensity >= 45 ? "good" : metrics.lexicalDensity >= 35 ? "warning" : "critical",
      description: `Lexical density (content words): ${metrics.lexicalDensity}%`,
    },
    {
      label: "Clarity",
      value: 100 - metrics.polysemyEntropy,
      status: metrics.polysemyEntropy <= 30 ? "good" : metrics.polysemyEntropy <= 42 ? "warning" : "critical",
      description: `Ambiguity score: ${metrics.polysemyEntropy}% (lower is better)`,
    },
    {
      label: "Grade",
      value: metrics.gradeLevel,
      target: metrics.targetGradeLevel,
      status: !metrics.targetGradeLevel || Math.abs(metrics.gradeLevel - metrics.targetGradeLevel) <= 0.5 ? "good" : Math.abs(metrics.gradeLevel - metrics.targetGradeLevel) <= 1.5 ? "warning" : "critical",
      description: metrics.targetGradeLevel ? `Reading level: ${metrics.gradeLevel} (target: ${metrics.targetGradeLevel})` : `Reading level: ${metrics.gradeLevel}`,
    },
    {
      label: "Citations",
      value: metrics.citationConfidence,
      status: metrics.citationConfidence >= 87 ? "good" : metrics.citationConfidence >= 70 ? "warning" : "critical",
      description: `Citation confidence: ${metrics.citationConfidence}%`,
    },
    {
      label: "Inclusive",
      value: metrics.inclusiveLanguagePass ? 100 : 0,
      status: metrics.inclusiveLanguagePass ? "good" : "critical",
      description: metrics.inclusiveLanguagePass ? "Inclusive language check passed" : "Inclusive language issues detected",
    },
  ];

  const getStatusColor = (status: "good" | "warning" | "critical") => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800";
      case "warning":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800";
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800";
    }
  };

  const getStatusIcon = (status: "good" | "warning" | "critical") => {
    switch (status) {
      case "good":
        return <Check className="h-3 w-3" />;
      case "warning":
        return <AlertTriangle className="h-3 w-3" />;
      case "critical":
        return <X className="h-3 w-3" />;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border h-16 flex items-center justify-center gap-3 px-4 z-10" data-testid="metrics-bar">
      {metricsList.map((metric) => (
        <Tooltip key={metric.label}>
          <TooltipTrigger asChild>
            <Badge
              variant="outline"
              className={`h-8 px-3 gap-2 text-xs font-medium transition-all hover-elevate cursor-default ${getStatusColor(metric.status)}`}
              data-testid={`badge-metric-${metric.label.toLowerCase()}`}
            >
              {getStatusIcon(metric.status)}
              <span className="font-mono">{metric.label}</span>
              <span className="font-mono font-semibold">{metric.value}{metric.target && `/${metric.target}`}</span>
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-sm">{metric.description}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
