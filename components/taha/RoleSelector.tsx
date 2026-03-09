// RoleSelector - Taha
"use client";

import { UserRole } from "@/types";
import { cn } from "@/lib/cn";

const ROLE_CONFIG: {
  value: UserRole;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    value: "STUDENT",
    label: "Student",
    icon: "🎓",
    description: "Looking for a safe, affordable hostel near campus."
  },
  {
    value: "PARENT",
    label: "Parent / Guardian",
    icon: "👪",
    description: "Monitor your child’s hostel and complaint status."
  },
  {
    value: "OWNER",
    label: "Hostel Owner",
    icon: "🏠",
    description: "List and verify your hostel for thousands of students."
  },
  {
    value: "COOK",
    label: "Kitchen Partner",
    icon: "🍛",
    description: "Sell home-cooked meals to nearby hostels."
  }
];

interface RoleSelectorProps {
  value: UserRole | null;
  onChange: (role: UserRole) => void;
  error?: string;
}

export function RoleSelector({ value, onChange, error }: RoleSelectorProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-700">Select your role</p>
      <div className="grid gap-3 md:grid-cols-2">
        {ROLE_CONFIG.map((role) => {
          const selected = value === role.value;
          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              className={cn(
                "flex h-full flex-col items-start rounded-xl border px-4 py-3 text-left transition-all",
                "hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                selected
                  ? "border-primary bg-blue-50/70 shadow-md"
                  : "border-slate-200 bg-white"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{role.icon}</span>
                <span className="font-semibold text-slate-900">{role.label}</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{role.description}</p>
            </button>
          );
        })}
      </div>
      {error && <p className="text-xs text-danger mt-1">{error}</p>}
    </div>
  );
}

