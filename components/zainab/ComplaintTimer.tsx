
"use client";

import { useEffect, useMemo, useState } from "react";
import { ComplaintStatus } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ComplaintTimerProps {
  title: string;
  category: string;
  status: ComplaintStatus;
  deadline: string; // ISO
}

export function ComplaintTimer({ title, category, status, deadline }: ComplaintTimerProps) {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { remainingMs, percent, label, urgent } = useMemo(() => {
    const deadlineDate = new Date(deadline);
    const windowMs = 48 * 60 * 60 * 1000;
    const startDate = new Date(deadlineDate.getTime() - windowMs);
    const totalMs = deadlineDate.getTime() - startDate.getTime();
    const remainingMs = Math.max(0, deadlineDate.getTime() - now.getTime());
    const percentDone = Math.min(100, (1 - remainingMs / totalMs) * 100);

    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    const label =
      remainingMs <= 0 ? "Deadline passed" : `${hours}h ${minutes}m remaining`;

    const urgent = remainingMs > 0 && remainingMs <= 6 * 60 * 60 * 1000;

    return {
      remainingMs,
      percent: percentDone,
      label,
      urgent
    };
  }, [deadline, now]);

  const statusClasses =
    status === "PENDING"
      ? "bg-yellow-50 text-yellow-800 border-yellow-200"
      : status === "IN_PROGRESS"
      ? "bg-blue-50 text-blue-700 border-blue-200"
      : status === "RESOLVED"
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-red-50 text-red-700 border-red-200";

  return (
    <Card>
      <CardContent className="space-y-2 p-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <p className="text-xs text-slate-500">{category}</p>
          </div>
          <Badge className={statusClasses}>{status}</Badge>
        </div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center justify-between">
            <span className={urgent ? "font-semibold text-danger" : "text-slate-600"}>
              {urgent && remainingMs > 0 ? "⚠️ Urgent" : "Time remaining"}
            </span>
            <span className="font-medium text-slate-800">{label}</span>
          </div>
          <Progress value={percent} className={urgent ? "bg-red-100" : undefined} />
        </div>
      </CardContent>
    </Card>
  );
}

