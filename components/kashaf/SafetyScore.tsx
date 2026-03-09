// SafetyScore - Kashaf
import { calculateSafetyScore, getSafetyLevel } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface SafetyScoreProps {
  hasCCTV: boolean;
  hasBiometric: boolean;
  hasFemaleFloor: boolean;
  hasSecurityGuard: boolean;
  hasEmergencyContact: boolean;
}

export function SafetyScore(props: SafetyScoreProps) {
  const score = calculateSafetyScore({
    hasCCTV: props.hasCCTV,
    hasBiometric: props.hasBiometric,
    hasFemaleFloor: props.hasFemaleFloor,
    hasSecurityGuard: props.hasSecurityGuard,
    hasEmergencyContact: props.hasEmergencyContact
  });
  const { label, color, bg } = getSafetyLevel(score);

  const features: { key: keyof SafetyScoreProps; label: string }[] = [
    { key: "hasCCTV", label: "24/7 CCTV" },
    { key: "hasBiometric", label: "Biometric entry" },
    { key: "hasFemaleFloor", label: "Dedicated female floor" },
    { key: "hasSecurityGuard", label: "Security guard" },
    { key: "hasEmergencyContact", label: "Emergency contact" }
  ];

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Safety score</h3>
          <p className="text-xs text-slate-500">Based on verified safety features</p>
        </div>
        <Badge className={`${bg} ${color} border-none text-xs`}>{label}</Badge>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-2xl font-semibold text-slate-900">{score}</span>
        <span className="text-xs text-slate-500">/ 100</span>
      </div>
      <Progress value={score} />
      <ul className="grid grid-cols-2 gap-2 text-xs">
        {features.map((f) => {
          const enabled = props[f.key];
          return (
            <li
              key={f.key}
              className={`inline-flex items-center gap-2 rounded-full px-2 py-1 ${
                enabled ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-500"
              }`}
            >
              <span>{enabled ? "✅" : "⬜"}</span>
              <span>{f.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

