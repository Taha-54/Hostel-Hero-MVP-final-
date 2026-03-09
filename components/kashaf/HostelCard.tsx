// HostelCard - Kashaf
import Image from "next/image";
import { Hostel } from "@/types";
import { formatPKR, getSafetyLevel } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HostelCardProps {
  hostel: Hostel;
  onViewDetails?: () => void;
}

export function HostelCard({ hostel, onViewDetails }: HostelCardProps) {
  const safety = getSafetyLevel(hostel.safetyScore);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={hostel.photo || "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"}
          alt={hostel.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {hostel.isVerified && (
          <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white shadow">
            ✅ Verified
          </span>
        )}
        <span
          className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-xs font-medium shadow ${safety.bg} ${safety.color}`}
        >
          {hostel.safetyScore}/100
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
          5 students viewing now
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{hostel.name}</h3>
            <p className="text-xs text-slate-500">
              {hostel.city} • {hostel.address}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">From</p>
            <p className="text-base font-semibold text-slate-900">
              {formatPKR(hostel.pricePerMonth)}
            </p>
            <p className="text-[11px] text-slate-500">per month</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          <Badge>{hostel.roomType}</Badge>
          <Badge>{hostel.gender}</Badge>
          <Badge className="bg-yellow-50 text-yellow-800 border-yellow-200">
            ⭐ {hostel.rating.toFixed(1)} ({hostel.reviewCount} reviews)
          </Badge>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <Button size="sm" className="flex-1" onClick={onViewDetails}>
            View Details
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1"
            asChild
          >
            <a href={`https://wa.me/${hostel.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

