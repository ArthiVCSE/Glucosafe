import React from "react";
import { cn } from "../../lib/utils";
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";

export type RiskLevel = "low" | "medium" | "high";

interface PredictiveIndicatorProps {
  level: RiskLevel;
  message: string;
  className?: string;
}

export function PredictiveIndicator({ level, message, className }: PredictiveIndicatorProps) {
  const config = {
    low: {
      color: "text-green-500",
      bg: "bg-green-50",
      border: "border-green-200",
      icon: CheckCircle2,
      label: "Safe",
    },
    medium: {
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "border-amber-200",
      icon: AlertTriangle,
      label: "Monitor",
    },
    high: {
      color: "text-warning",
      bg: "bg-red-50",
      border: "border-red-200",
      icon: AlertCircle,
      label: "Elevated Risk",
    },
  };

  const { color, bg, border, icon: Icon, label } = config[level];

  return (
    <div className={cn("flex items-start p-4 rounded-lg border", bg, border, className)}>
      <Icon className={cn("w-6 h-6 mr-3 shrink-0 mt-0.5", color)} />
      <div>
        <h4 className={cn("font-semibold text-sm", color)}>{label}</h4>
        <p className="text-sm text-gray-700 mt-1">{message}</p>
      </div>
    </div>
  );
}
