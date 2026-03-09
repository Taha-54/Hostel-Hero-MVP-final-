// hostel browse page - Kashaf
"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/taha/Navbar";
import { SearchFilters, HostelFilterState } from "@/components/kashaf/SearchFilters";
import { HostelCard } from "@/components/kashaf/HostelCard";
import { Hostel } from "@/types";
import { formatPKR } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const MOCK_HOSTELS: Hostel[] = [
  {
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
    description: "Secure boys hostel with biometric entry and CCTV."
  },
  {
    id: "2",
    name: "Gulberg Girls Residency",
    city: "Lahore",
    address: "Gulberg II, behind Liberty",
    pricePerMonth: 25000,
    roomType: "PRIVATE",
    gender: "FEMALE",
    isVerified: true,
    rating: 4.9,
    reviewCount: 89,
    safetyScore: 92,
    photo: "",
    whatsapp: "923111234567",
    description: "Premium girls hostel with 24/7 security and on-site warden."
  },
  {
    id: "3",
    name: "Student Inn Hostel",
    city: "Islamabad",
    address: "H-12, near NUST Gate 1",
    pricePerMonth: 20000,
    roomType: "SHARED",
    gender: "MALE",
    isVerified: false,
    rating: 4.2,
    reviewCount: 54,
    safetyScore: 64,
    photo: "",
    whatsapp: "923451234567",
    description: "Budget-friendly option close to campus."
  }
];

const DEFAULT_FILTERS: HostelFilterState = {
  city: "",
  minBudget: "",
  maxBudget: "",
  roomTypes: [],
  gender: "",
  verifiedOnly: false,
  safetyLevels: []
};

type SortOption = "NEWEST" | "PRICE_ASC" | "PRICE_DESC" | "SAFETY";

export default function HostelsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<HostelFilterState>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("NEWEST");
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const city = searchParams.get("city");
    if (city) {
      setFilters((prev) => ({ ...prev, city }));
    }
    const timeout = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timeout);
  }, [searchParams]);

  const filteredHostels = useMemo(() => {
    let list = [...MOCK_HOSTELS];
    const { city, minBudget, maxBudget, roomTypes, gender, verifiedOnly, safetyLevels } = filters;

    if (city) list = list.filter((h) => h.city === city);
    if (minBudget) list = list.filter((h) => h.pricePerMonth >= Number(minBudget));
    if (maxBudget) list = list.filter((h) => h.pricePerMonth <= Number(maxBudget));
    if (roomTypes.length) list = list.filter((h) => roomTypes.includes(h.roomType));
    if (gender) list = list.filter((h) => h.gender === gender);
    if (verifiedOnly) list = list.filter((h) => h.isVerified);
    if (safetyLevels.length) {
      list = list.filter((h) => {
        if (h.safetyScore >= 80) return safetyLevels.includes("HIGH");
        if (h.safetyScore >= 50) return safetyLevels.includes("MEDIUM");
        return safetyLevels.includes("LOW");
      });
    }

    switch (sort) {
      case "PRICE_ASC":
        list.sort((a, b) => a.pricePerMonth - b.pricePerMonth);
        break;
      case "PRICE_DESC":
        list.sort((a, b) => b.pricePerMonth - a.pricePerMonth);
        break;
      case "SAFETY":
        list.sort((a, b) => b.safetyScore - a.safetyScore);
        break;
      default:
        break;
    }

    return list;
  }, [filters, sort]);

  const resultCityLabel = filters.city || "Pakistan";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-20 pb-10 md:flex-row md:gap-6">
        <aside className="hidden w-full md:block md:w-64 lg:w-72">
          <SearchFilters value={filters} onChange={setFilters} />
        </aside>

        <section className="flex-1 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-slate-900 font-[var(--font-sora)]">
                Hostels in {resultCityLabel}
              </h1>
              <p className="text-xs text-slate-500">
                {filteredHostels.length
                  ? `Showing ${filteredHostels.length} verified hostels in ${resultCityLabel}`
                  : `No hostels found in ${resultCityLabel}. Try changing filters.`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="hidden text-xs text-slate-600 md:block">
                Sort by
              </label>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
              >
                <option value="NEWEST">Newest</option>
                <option value="PRICE_ASC">Price Low-High</option>
                <option value="PRICE_DESC">Price High-Low</option>
                <option value="SAFETY">Safety Score</option>
              </select>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="md:hidden"
                onClick={() => setShowMobileFilters(true)}
              >
                Filters
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-2xl bg-slate-200/60"
                />
              ))}
            </div>
          ) : filteredHostels.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center">
              <div className="text-4xl mb-2">🏙️</div>
              <p className="text-sm font-semibold text-slate-800">
                No hostels match your filters yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try expanding your budget range, switching city or removing some filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredHostels.map((hostel) => (
                <HostelCard
                  key={hostel.id}
                  hostel={hostel}
                  onViewDetails={() => router.push(`/hostels/${hostel.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {showMobileFilters && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden">
          <div className="absolute inset-x-0 bottom-0 max-h-[70vh] rounded-t-2xl bg-white p-4 shadow-xl">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800">Filters</p>
              <button
                type="button"
                className="rounded-full px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"
                onClick={() => setShowMobileFilters(false)}
              >
                Close
              </button>
            </div>
            <div className="h-[1px] w-10 rounded-full bg-slate-200 mx-auto mb-3" />
            <div className="h-[calc(70vh-80px)] overflow-y-auto">
              <SearchFilters value={filters} onChange={setFilters} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

