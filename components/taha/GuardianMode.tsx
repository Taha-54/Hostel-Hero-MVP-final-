// GuardianMode - Taha
\"use client\";

import { useMemo, useState } from \"react\";
import { Card, CardContent, CardHeader, CardTitle } from \"@/components/ui/card\";
import { Badge } from \"@/components/ui/badge\";
import { Button } from \"@/components/ui/button\";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from \"@/components/ui/dialog\";
import { getTimeAgo } from \"@/lib/utils\";

const MOCK_CHECKINS = [
  { id: 1, time: new Date(Date.now() - 1000 * 60 * 20).toISOString(), type: \"Check-in\", location: \"Hostel Gate\" },
  { id: 2, time: new Date(Date.now() - 1000 * 60 * 90).toISOString(), type: \"Wi-Fi Login\", location: \"Study Room\" },
  { id: 3, time: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), type: \"Check-out\", location: \"Main Road\" },
  { id: 4, time: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), type: \"Check-in\", location: \"Hostel Gate\" }
];

interface GuardianModeProps {
  isSafe?: boolean;
}

export function GuardianMode({ isSafe = true }: GuardianModeProps) {
  const statusLabel = isSafe ? \"All good\" : \"Attention needed\";
  const todayDate = useMemo(() => new Date().toDateString(), []);
  const [alertSent, setAlertSent] = useState(false);

  return (
    <div className=\"space-y-4\">
      <Card>
        <CardHeader className=\"flex items-center justify-between gap-4\">
          <div>
            <CardTitle>Guardian Mode</CardTitle>
            <p className=\"mt-1 text-sm text-slate-500\">
              Live snapshot of your child&apos;s hostel safety and recent activity.
            </p>
          </div>
          <div className=\"flex items-center gap-2\">
            <span
              className={`relative inline-flex h-3 w-3 rounded-full ${
                isSafe ? \"bg-success\" : \"bg-danger\"
              }`}
            >
              <span className=\"absolute inset-0 animate-ping rounded-full opacity-60\" />
            </span>
            <span className=\"text-sm font-medium text-slate-700\">{statusLabel}</span>
          </div>
        </CardHeader>
        <CardContent className=\"flex flex-wrap items-center justify-between gap-4 text-sm\">
          <div className=\"flex flex-wrap items-center gap-3\">
            <Badge className=\"bg-green-50 text-green-700 border-green-200\">
              ✅ Verified hostel on HostelHero
            </Badge>
            <Badge className=\"bg-blue-50 text-blue-700 border-blue-200\">
              🔐 Guardian check-ins enabled
            </Badge>
            <Badge className=\"bg-slate-50 text-slate-700 border-slate-200\">
              📅 Today: {todayDate}
            </Badge>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                size=\"sm\"
                variant=\"destructive\"
              >
                🚨 Emergency alert
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Send emergency alert?</DialogTitle>
                <DialogDescription>
                  This will immediately notify the hostel warden and HostelHero support with
                  your child&apos;s latest check‑in location.
                </DialogDescription>
              </DialogHeader>
              <div className=\"space-y-3 text-sm\">
                <p className=\"text-slate-700\">
                  Only use this if you suspect your child is unsafe or unreachable.
                </p>
                <Button
                  variant=\"destructive\"
                  className=\"w-full\"
                  onClick={() => setAlertSent(true)}
                >
                  Confirm emergency alert
                </Button>
                {alertSent && (
                  <p className=\"text-xs text-success\">
                    ✅ Alert sent. Our team and the hostel have been notified.
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Check-ins</CardTitle>
        </CardHeader>
        <CardContent>
          <div className=\"overflow-hidden rounded-xl border border-slate-100\">
            <table className=\"min-w-full text-left text-sm\">
              <thead className=\"bg-slate-50 text-xs font-medium uppercase text-slate-500\">
                <tr>
                  <th className=\"px-4 py-2\">Time</th>
                  <th className=\"px-4 py-2\">Activity</th>
                  <th className=\"px-4 py-2\">Location</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_CHECKINS.map((entry, index) => {
                  const isToday =
                    new Date(entry.time).toDateString() === new Date().toDateString();
                  return (
                    <tr
                      key={entry.id}
                      className={index % 2 === 0 ? \"bg-white\" : \"bg-slate-50/60\"}
                    >
                      <td className=\"px-4 py-2 text-slate-700\">
                        <div className=\"flex items-center gap-2\">
                          <span>{getTimeAgo(entry.time)}</span>
                          {isToday && (
                            <span className=\"rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary\">
                              Today
                            </span>
                          )}
                        </div>
                      </td>
                      <td className=\"px-4 py-2 text-slate-700\">{entry.type}</td>
                      <td className=\"px-4 py-2 text-slate-500\">{entry.location}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


