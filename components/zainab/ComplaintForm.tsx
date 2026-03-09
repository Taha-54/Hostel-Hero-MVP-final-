
"use client";

import { useState } from "react";
import { z } from "zod";
import { SeverityLevel } from "@/types";
import { apiPost } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/taha/LoadingSpinner";

const schema = z.object({
  title: z.string().min(4, "Title must be at least 4 characters"),
  category: z.string().min(1, "Select a category"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  severity: z.enum(["LOW", "MEDIUM", "HIGH"]),
  photo: z.any().optional()
});

type FormValues = z.infer<typeof schema>;

export function ComplaintForm() {
  const [values, setValues] = useState<FormValues>({
    title: "",
    category: "",
    description: "",
    severity: "MEDIUM",
    photo: undefined
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [chars, setChars] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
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
    setSubmitting(true);
    setSuccess(false);
    try {
      await apiPost("/api/complaints", {
        title: values.title,
        category: values.category,
        description: values.description,
        severity: values.severity
      });
      setSuccess(true);
      setValues({
        title: "",
        category: "",
        description: "",
        severity: "MEDIUM",
        photo: undefined
      });
      setChars(0);
    } finally {
      setSubmitting(false);
    }
  }

  const disable =
    submitting ||
    !values.title ||
    !values.category ||
    values.description.length < 20 ||
    !!Object.values(errors).find(Boolean);

  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <CardTitle>Submit a complaint</CardTitle>
          <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
            ⏱️ Owner responds within 48 hours — guaranteed
          </Badge>
        </div>
        {success && (
          <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-2 text-xs text-green-700">
            <span className="text-xl">✅</span>
            <span>Your complaint has been submitted successfully.</span>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="space-y-1">
            <Label>Title</Label>
            <Input
              value={values.title}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="Water issue in washroom, noisy roommate, security concern..."
            />
            {errors.title && (
              <p className="text-xs text-danger">{errors.title}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label>Category</Label>
            <select
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              value={values.category}
              onChange={(e) => setField("category", e.target.value)}
            >
              <option value="">Select category</option>
              <option value="MAINTENANCE">Maintenance</option>
              <option value="SECURITY">Security</option>
              <option value="FOOD">Food</option>
              <option value="BILLING">Billing</option>
              <option value="OTHER">Other</option>
            </select>
            {errors.category && (
              <p className="text-xs text-danger">{errors.category}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label>Description</Label>
            <Textarea
              rows={4}
              value={values.description}
              onChange={(e) => {
                setChars(e.target.value.length);
                setField("description", e.target.value);
              }}
              placeholder="Explain what happened, when it happened, and any evidence you have..."
            />
            <div className="flex items-center justify-between text-[11px]">
              <span className={values.description.length < 20 ? "text-danger" : "text-slate-500"}>
                {values.description.length < 20
                  ? "Minimum 20 characters required"
                  : "Looks good"}
              </span>
              <span className="text-slate-500">{chars} / 500</span>
            </div>
            {errors.description && (
              <p className="text-xs text-danger">{errors.description}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label>Severity</Label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["LOW", "MEDIUM", "HIGH"] as SeverityLevel[]).map((level) => {
                const active = values.severity === level;
                const base =
                  level === "LOW"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : level === "MEDIUM"
                    ? "border-yellow-200 bg-yellow-50 text-yellow-800"
                    : "border-red-200 bg-red-50 text-red-700";
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setField("severity", level)}
                    className={`rounded-lg border px-2 py-1 font-medium ${
                      active ? base : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {level === "LOW" && "Low"}
                    {level === "MEDIUM" && "Medium"}
                    {level === "HIGH" && "High"}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <Label>Attach photo (optional)</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setField("photo", e.target.files?.[0])}
            />
          </div>

          <Button type="submit" disabled={disable} className="mt-2 w-full">
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <LoadingSpinner size="sm" />
                <span>Submitting...</span>
              </span>
            ) : (
              "Submit complaint"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

