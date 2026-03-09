
"use client";

import { useState } from "react";
import { z } from "zod";
import { apiPost } from "@/lib/api";
import { RoommateMatch } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { LoadingSpinner } from "@/components/taha/LoadingSpinner";

const schema = z.object({
  sleepSchedule: z.string().min(1, "Select a sleep schedule"),
  studyHabits: z.string().min(1, "Select your study habits"),
  cleanliness: z.string().min(1, "Select cleanliness preference"),
  acPreference: z.string().min(1, "Select AC preference"),
  smoking: z.string().min(1, "Select smoking preference"),
  gender: z.string().min(1, "Select gender preference"),
  city: z.string().min(2, "Enter a city"),
  hostelName: z.string().min(2, "Enter hostel/area"),
  minBudget: z.number().min(1000, "Budget too low"),
  maxBudget: z.number().min(1000, "Budget too low")
});

type FormValues = z.infer<typeof schema>;

interface RoommateQuestionnaireProps {
  onMatches?: (matches: RoommateMatch[]) => void;
}

export function RoommateQuestionnaire({ onMatches }: RoommateQuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<FormValues>({
    sleepSchedule: "",
    studyHabits: "",
    cleanliness: "",
    acPreference: "",
    smoking: "",
    gender: "",
    city: "",
    hostelName: "",
    minBudget: 15000,
    maxBudget: 25000
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [loading, setLoading] = useState(false);

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    const parsed = schema.safeParse(next);
    if (!parsed.success) {
      const fieldError = parsed.error.formErrors.fieldErrors[key]?.[0];
      setErrors((prev) => ({ ...prev, [key]: fieldError }));
    } else {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit() {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof FormValues, string>> = {};
      for (const [k, v] of Object.entries(parsed.error.formErrors.fieldErrors)) {
        const first = v?.[0];
        if (first) fieldErrors[k as keyof FormValues] = first;
      }
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    try {
      const res = await apiPost<RoommateMatch[]>("/api/roommate", {
        intent: "match",
        ...parsed.data
      });
      if (res.success && res.data && onMatches) {
        onMatches(res.data);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Roommate preferences</CardTitle>
        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Step {step} of {totalSteps}
            </span>
            <span>
              {step === 1 && "Lifestyle"}
              {step === 2 && "Habits"}
              {step === 3 && "Location & budget"}
            </span>
          </div>
          <Progress value={progress} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === 1 && (
          <div className="grid gap-3 md:grid-cols-2 animate-[fadeInUp_0.25s_ease-out]">
            <PreferenceGroup
              label="Sleep schedule"
              value={values.sleepSchedule}
              error={errors.sleepSchedule}
              options={[
                ["EARLY", "Early sleeper"],
                ["LATE", "Night owl"],
                ["FLEXIBLE", "Flexible"]
              ]}
              onSelect={(v) => setField("sleepSchedule", v)}
            />
            <PreferenceGroup
              label="Study habits"
              value={values.studyHabits}
              error={errors.studyHabits}
              options={[
                ["ROOM", "Mostly in room"],
                ["LIBRARY", "Library"],
                ["MIX", "Mix of both"]
              ]}
              onSelect={(v) => setField("studyHabits", v)}
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-3 md:grid-cols-3 animate-[fadeInUp_0.25s_ease-out]">
            <PreferenceGroup
              label="Cleanliness"
              value={values.cleanliness}
              error={errors.cleanliness}
              options={[
                ["VERY", "Very tidy"],
                ["NORMAL", "Normal"],
                ["RELAXED", "Relaxed"]
              ]}
              onSelect={(v) => setField("cleanliness", v)}
            />
            <PreferenceGroup
              label="AC preference"
              value={values.acPreference}
              error={errors.acPreference}
              options={[
                ["ALWAYS", "Always on"],
                ["NIGHT", "Only at night"],
                ["RARELY", "Rarely"]
              ]}
              onSelect={(v) => setField("acPreference", v)}
            />
            <PreferenceGroup
              label="Smoking"
              value={values.smoking}
              error={errors.smoking}
              options={[
                ["NO", "Non‑smoker"],
                ["OK", "Okay with smoking"],
                ["SMOKER", "Smoker"]
              ]}
              onSelect={(v) => setField("smoking", v)}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 animate-[fadeInUp_0.25s_ease-out]">
            <div className="space-y-1">
              <Label>Gender preference</Label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {["MALE", "FEMALE", "ANY"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setField("gender", g)}
                    className={`rounded-lg border px-2 py-1 ${
                      values.gender === g
                        ? "border-primary bg-blue-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    {g === "MALE" && "Male"}
                    {g === "FEMALE" && "Female"}
                    {g === "ANY" && "Any"}
                  </button>
                ))}
              </div>
              {errors.gender && (
                <p className="text-[11px] text-danger">{errors.gender}</p>
              )}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <Label>City</Label>
                <Input
                  value={values.city}
                  onChange={(e) => setField("city", e.target.value)}
                />
                {errors.city && (
                  <p className="text-[11px] text-danger">{errors.city}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label>Hostel name / area</Label>
                <Input
                  value={values.hostelName}
                  onChange={(e) => setField("hostelName", e.target.value)}
                />
                {errors.hostelName && (
                  <p className="text-[11px] text-danger">{errors.hostelName}</p>
                )}
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <Label>Min budget (PKR)</Label>
                <Input
                  type="number"
                  value={values.minBudget}
                  onChange={(e) => setField("minBudget", Number(e.target.value || 0))}
                />
              </div>
              <div className="space-y-1">
                <Label>Max budget (PKR)</Label>
                <Input
                  type="number"
                  value={values.maxBudget}
                  onChange={(e) => setField("maxBudget", Number(e.target.value || 0))}
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <Button
            type="button"
            variant="outline"
            disabled={step === 1 || loading}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
          >
            Back
          </Button>
          {step < totalSteps ? (
            <Button
              type="button"
              disabled={loading}
              onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
            >
              Next
            </Button>
          ) : (
            <Button type="button" disabled={loading} onClick={handleSubmit}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  <span>Finding matches...</span>
                </span>
              ) : (
                "Find My Roommate!"
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface PreferenceGroupProps {
  label: string;
  value: string;
  error?: string;
  options: [string, string][];
  onSelect: (v: string) => void;
}

function PreferenceGroup({
  label,
  value,
  error,
  options,
  onSelect
}: PreferenceGroupProps) {
  return (
    <div className="space-y-1 text-xs">
      <p className="font-medium text-slate-700">{label}</p>
      <div className="space-y-1.5">
        {options.map(([id, title]) => {
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={`flex w-full items-center justify-between rounded-lg border px-2 py-1.5 ${
                selected ? "border-primary bg-blue-50" : "border-slate-200 bg-white"
              }`}
            >
              <span>{title}</span>
              {selected && <span className="text-primary text-lg">✔</span>}
            </button>
          );
        })}
      </div>
      {error && <p className="text-[11px] text-danger">{error}</p>}
    </div>
  );
}

