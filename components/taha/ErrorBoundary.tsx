// ErrorBoundary - Taha
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function AdminPanel() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Pending Verifications" value="18" badge="Hostels" />
        <MetricCard label="Active Students" value="10,248" badge="Last 30 days" />
        <MetricCard label="Open Complaints" value="32" badge="Across all cities" />
        <MetricCard label="Avg Safety Score" value="4.6★" badge="Platform-wide" />
      </div>

      <Tabs defaultValue="verifications">
        <TabsList>
          <TabsTrigger value="verifications">Pending Verifications</TabsTrigger>
          <TabsTrigger value="users">All Users</TabsTrigger>
          <TabsTrigger value="complaints">Complaints</TabsTrigger>
        </TabsList>

        <TabsContent value="verifications">
          <AdminTable
            headers={["Hostel", "City", "Owner", "Submitted", "Actions"]}
            rows={[
              ["Al-Noor Boys Hostel", "Lahore", "Ahmed Raza", "2 hours ago"],
              ["Gulberg Girls Residency", "Lahore", "Fatima Junaid", "6 hours ago"],
              ["Iqbal Town Hostel", "Islamabad", "Bilal Khan", "1 day ago"]
            ]}
            actions={["Verify", "Reject"]}
          />
        </TabsContent>

        <TabsContent value="users">
          <AdminTable
            headers={["Name", "Role", "City", "Joined", "Actions"]}
            rows={[
              ["Ali Hassan", "Student", "Lahore", "3 days ago"],
              ["Sara Malik", "Parent", "Karachi", "1 week ago"],
              ["Usman Tariq", "Hostel Owner", "Islamabad", "2 weeks ago"]
            ]}
            actions={["View", "Suspend"]}
          />
        </TabsContent>

        <TabsContent value="complaints">
          <AdminTable
            headers={["Title", "Hostel", "Severity", "Status", "Deadline", "Actions"]}
            rows={[
              ["Water issue", "Gulberg Girls Residency", "High", "Pending", "16h"],
              ["Security concern", "Al-Noor Boys Hostel", "Medium", "In progress", "22h"],
              ["Food quality", "Iqbal Town Hostel", "Low", "Resolved", "-"]
            ]}
            actions={["View", "Escalate"]}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({ label, value, badge }: { label: string; value: string; badge: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-slate-600">{label}</CardTitle>
      </CardHeader>
      <CardContent className="flex items-baseline justify-between">
        <span className="text-2xl font-semibold text-slate-900">{value}</span>
        <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-[11px]">{badge}</Badge>
      </CardContent>
    </Card>
  );
}

interface AdminTableProps {
  headers: string[];
  rows: string[][];
  actions: string[];
}

function AdminTable({ headers, rows, actions }: AdminTableProps) {
  return (
    <Card className="mt-4">
      <CardContent className="pt-4">
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-medium uppercase text-slate-500">
              <tr>
                {headers.map((header) => (
                  <th key={header} className="px-4 py-2">
                    {header}
                  </th>
                ))}
                <th className="px-4 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-2 text-slate-700">
                      {cell}
                    </td>
                  ))}
                  <td className="px-4 py-2 text-right">
                    <div className="flex justify-end gap-2">
                      {actions.map((action) => (
                        <Button
                          key={action}
                          size="sm"
                          variant={action === "Reject" || action === "Suspend" || action === "Escalate" ? "destructive" : "outline"}
                        >
                          {action}
                        </Button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

