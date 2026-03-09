
"use client";

import { useEffect, useState } from "react";
import { RoommateMatch } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MatchCardProps {
  match: RoommateMatch;
}

export function MatchCard({ match }: MatchCardProps) {
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (!toastVisible) return;
    const id = setTimeout(() => setToastVisible(false), 3000);
    return () => clearTimeout(id);
  }, [toastVisible]);

  const initial = match.firstName.charAt(0).toUpperCase();

  return (
    <div className="relative">
      <Card className="flex h-full flex-col">
        <CardContent className="space-y-3 p-4 text-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {initial}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {match.firstName}
              </p>
              <p className="text-xs text-slate-500">
                {match.city} • {match.hostelArea}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-600">Compatibility</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-semibold text-slate-900">
                {match.compatibilityScore}%
              </span>
            </div>
            <Progress value={match.compatibilityScore} />
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {match.matchedTraits.map((trait) => (
              <Badge
                key={trait}
                className="bg-green-50 text-green-700 border-green-200"
              >
                {trait}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>Budget</span>
            <span className="font-semibold text-slate-900">
              PKR {match.budget.toLocaleString("en-PK")}
            </span>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              className="flex-1"
              onClick={() => setToastVisible(true)}
            >
              Send Request
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
            >
              See More
            </Button>
          </div>
        </CardContent>
      </Card>

      {toastVisible && (
        <div className="pointer-events-none absolute inset-x-0 -bottom-14 flex justify-center">
          <div className="flex items-center gap-2 rounded-full bg-green-600 px-4 py-1.5 text-xs font-medium text-white shadow-lg">
            ✅ Request sent! We&apos;ll notify you when {match.firstName} responds.
          </div>
        </div>
      )}
    </div>
  );
}

