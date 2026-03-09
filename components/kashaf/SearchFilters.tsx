// SearchFilters - Kashaf
"use client";

import { ChangeEvent } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RoomType, GenderType } from "@/types";

export interface HostelFilterState {
  city: string;
  minBudget: string;
  maxBudget: string;
  roomTypes: RoomType[];
  gender: GenderType | "";
  verifiedOnly: boolean;
  safetyLevels: ("HIGH" | "MEDIUM" | "LOW")[];
}

interface SearchFiltersProps {
  value: HostelFilterState;
  onChange: (next: HostelFilterState) => void;
}

export function SearchFilters({ value, onChange }: SearchFiltersProps) {
  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value: newVal } = e.target;
    onChange({ ...value, [name]: newVal });
  }

  function toggleRoomType(type: RoomType) {
    const exists = value.roomTypes.includes(type);
    onChange({
      ...value,
      roomTypes: exists ? value.roomTypes.filter((t) => t !== type) : [...value.roomTypes, type]
    });
  }

  function toggleSafety(level: "HIGH" | "MEDIUM" | "LOW") {
    const exists = value.safetyLevels.includes(level);
    onChange({
      ...value,
      safetyLevels: exists ? value.safetyLevels.filter((l) => l !== level) : [...value.safetyLevels, level]
    });
  }

  function clearFilters() {
    onChange({
      city: "",
      minBudget: "",
      maxBudget: "",
      roomTypes: [],
      gender: "",
      verifiedOnly: false,
      safetyLevels: []
    });
  }

  return (
    <div className="sticky top-24 space-y-5 rounded-2xl border border-slate-200 bg-surface p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800">Filters</h2>
        <button
          type="button"
          className="text-xs font-medium text-primary hover:underline"
          onClick={clearFilters}
        >
          Clear all
        </button>
      </div>

      <div className="space-y-1">
        <Label htmlFor="city">City</Label>
        <select
          id="city"
          name="city"
          value={value.city}
          onChange={handleInputChange}
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <option value="">Any city</option>
          <option value="Lahore">Lahore</option>
          <option value="Karachi">Karachi</option>
          <option value="Islamabad">Islamabad</option>
          <option value="Peshawar">Peshawar</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="minBudget">Min budget</Label>
          <input
            id="minBudget"
            name="minBudget"
            type="number"
            value={value.minBudget}
            onChange={handleInputChange}
            className="h-9 w-full rounded-lg border border-slate-200 px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            placeholder="10000"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="maxBudget">Max budget</Label>
          <input
            id="maxBudget"
            name="maxBudget"
            type="number"
            value={value.maxBudget}
            onChange={handleInputChange}
            className="h-9 w-full rounded-lg border border-slate-200 px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            placeholder="30000"
          />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Room type</p>
        {(["SHARED", "PRIVATE", "EXECUTIVE"] as RoomType[]).map((type) => (
          <label key={type} className="flex items-center gap-2 text-xs text-slate-600">
            <Checkbox
              checked={value.roomTypes.includes(type)}
              onCheckedChange={() => toggleRoomType(type)}
            />
            <span>
              {type === "SHARED" && "Shared room"}
              {type === "PRIVATE" && "Private"}
              {type === "EXECUTIVE" && "Executive"}
            </span>
          </label>
        ))}
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Gender preference</p>
        {(["MALE", "FEMALE", "MIXED"] as GenderType[]).map((g) => (
          <label key={g} className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="radio"
              name="gender"
              value={g}
              checked={value.gender === g}
              onChange={handleInputChange}
              className="h-3.5 w-3.5 border-slate-300 text-primary focus:ring-primary"
            />
            <span>
              {g === "MALE" && "Boys"}
              {g === "FEMALE" && "Girls"}
              {g === "MIXED" && "Mixed"}
            </span>
          </label>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
        <div>
          <p className="text-xs font-medium text-slate-700">Verified only</p>
          <p className="text-[11px] text-slate-500">Hostels verified by HostelHero team</p>
        </div>
        <Switch
          checked={value.verifiedOnly}
          onCheckedChange={(checked) => onChange({ ...value, verifiedOnly: checked === true })}
        />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-700">Safety level</p>
        {["HIGH", "MEDIUM", "LOW"].map((level) => (
          <label key={level} className="flex items-center gap-2 text-xs text-slate-600">
            <Checkbox
              checked={value.safetyLevels.includes(level as any)}
              onCheckedChange={() => toggleSafety(level as any)}
            />
            <span>
              {level === "HIGH" && "High (80+ score)"}
              {level === "MEDIUM" && "Moderate (50-79)"}
              {level === "LOW" && "All hostels"}
            </span>
          </label>
        ))}
      </div>

      <Button type="button" className="w-full">
        Apply filters
      </Button>
    </div>
  );
}

