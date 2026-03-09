// HealthDashboard - Taha
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

type Status = "good" | "warning" | "bad";

function statusColor(status: Status) {
  if (status === "good") return "bg-green-100 text-green-700 border-green-200";
  if (status === "warning") return "bg-yellow-100 text-yellow-800 border-yellow-300";
  return "bg-red-100 text-red-700 border-red-200";
}

export function HealthDashboard() {
  const lastUpdated = new Date().toLocaleString();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold font-[var(--font-sora)] text-slate-900">
            Platform Health Dashboard
          </h1>
          <p className="text-sm text-slate-600">
            Simulated reliability, performance, and maintainability metrics for HostelHero PK.
          </p>
        </div>
        <Badge className="bg-slate-900 text-white border-slate-900">Admin only</Badge>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard
          title="Uptime"
          value="99.7%"
          description="Last 30 days (simulated)"
          progress={99.7}
          status="good"
        />
        <MetricCard
          title="Error Rate"
          value="0.3%"
          description="Last 24 hours"
          progress={0.3}
          status="good"
        />
        <MetricCard
          title="Successful Logins"
          value="1,247"
          description="Last 7 days"
          progress={72}
          status="good"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard
          title="Avg API Response Time"
          value="142ms"
          description="Across all routes"
          progress={60}
          status="good"
        />
        <MetricCard
          title="Avg Page Load Time"
          value="1.8s"
          description="First contentful paint"
          progress={70}
          status="warning"
        />
        <MetricCard
          title="Database Query Avg"
          value="45ms"
          description="Prisma/PostgreSQL"
          progress={55}
          status="good"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard
          title="Total Files"
          value="34"
          description="Source + config files"
          progress={40}
          status="good"
        />
        <MetricCard
          title="Components / API Routes"
          value="18 / 7"
          description="UI + backend endpoints"
          progress={60}
          status="good"
        />
        <MetricCard
          title="Code Coverage"
          value="78%"
          description="Unit/integration tests (simulated)"
          progress={78}
          status="warning"
        />
      </div>

      <p className="text-xs text-slate-500">
        Last updated: <span className="font-medium text-slate-600">{lastUpdated}</span>
      </p>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  progress: number;
  status: Status;
}

function MetricCard({ title, value, description, progress, status }: MetricCardProps) {
  const label =
    status === "good" ? "Healthy" : status === "warning" ? "Monitor" : "Needs attention";

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-sm font-medium text-slate-700">{title}</CardTitle>
        <p className="text-xs text-slate-500">{description}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-slate-900">{value}</span>
          <Badge className={statusColor(status)}>{label}</Badge>
        </div>
        <Progress value={progress} />
      </CardContent>
    </Card>
  );
}

