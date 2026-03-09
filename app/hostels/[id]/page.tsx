"use client";

import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/components/taha/Navbar";
import { SafetyScore } from "@/components/kashaf/SafetyScore";
import { ReviewSection } from "@/components/kashaf/ReviewSection";
import { Hostel } from "@/types";
import { formatPKR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const MOCK_HOSTEL: Hostel = {
  id: "1",
  name: "Al-Noor Boys Hostel",
  city: "Lahore",
  address: "Near UET, Main GT Road",
  pricePerMonth: 18000,
  roomType: "SHARED",
  gender: "MALE",
  isVerified: true,
  rating: 4.7,
  reviewCount: 132,
  safetyScore: 86,
  photo: "",
  whatsapp: "923001234567",
  description: "Secure boys hostel with biometric entry, CCTV and 24/7 guards."
};

export default function HostelDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  // In a real app, we'd fetch by params.id. For MVP we reuse mock.
  const hostel = MOCK_HOSTEL;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pt-20 pb-12 space-y-6">
        <button
          type="button"
          className="text-xs text-slate-500 hover:text-slate-800"
          onClick={() => router.back()}
        >
          ← Back to results
        </button>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm">
          <div className="relative h-56 w-full">
            <Image
              src={
                hostel.photo ||
                "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
              }
              alt={hostel.name}
              fill
              className="object-cover"
            />
            {hostel.isVerified && (
              <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow">
                ✅ Verified hostel
              </span>
            )}
          </div>

          <div className="space-y-4 px-5 py-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-lg font-semibold text-slate-900 font-[var(--font-sora)]">
                  {hostel.name}
                </h1>
                <p className="text-xs text-slate-500">
                  {hostel.city} • {hostel.address}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
                  <Badge>{hostel.roomType}</Badge>
                  <Badge>{hostel.gender}</Badge>
                  <Badge className="bg-yellow-50 text-yellow-800 border-yellow-200">
                    ⭐ {hostel.rating.toFixed(1)} ({hostel.reviewCount} reviews)
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">From</p>
                <p className="text-xl font-semibold text-slate-900">
                  {formatPKR(hostel.pricePerMonth)}
                </p>
                <p className="text-[11px] text-slate-500">per month</p>
              </div>
            </div>

            <p className="text-xs text-slate-600">{hostel.description}</p>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Book now</Button>
              <Button size="sm" variant="outline" asChild>
                <a
                  href={`https://wa.me/${hostel.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <SafetyScore
          hasCCTV
          hasBiometric
          hasFemaleFloor={false}
          hasSecurityGuard
          hasEmergencyContact
        />

        <ReviewSection />
      </main>
    </div>
  );
}

