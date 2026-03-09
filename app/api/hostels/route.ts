// hostels API - Kashaf
import { NextRequest, NextResponse } from "next/server";
import { ZodError, z } from "zod";
import { prisma } from "@/lib/prisma";
import { ApiResponse, Hostel, RoomType, GenderType } from "@/types";
import { calculateSafetyScore } from "@/lib/utils";

const createHostelSchema = z.object({
  name: z.string().min(2),
  city: z.string().min(2),
  address: z.string().min(4),
  pricePerMonth: z.number().min(0),
  roomType: z.enum(["SHARED", "PRIVATE", "EXECUTIVE"]),
  gender: z.enum(["MALE", "FEMALE", "MIXED"]),
  isVerified: z.boolean().optional().default(false),
  photo: z.string().optional(),
  whatsapp: z.string().min(10),
  description: z.string().optional(),
  ownerId: z.string().optional()
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city") || undefined;
    const minBudget = searchParams.get("minBudget");
    const maxBudget = searchParams.get("maxBudget");
    const roomType = searchParams.get("roomType") as RoomType | null;
    const gender = searchParams.get("gender") as GenderType | null;
    const verifiedOnly = searchParams.get("verifiedOnly") === "true";
    const safetyLevel = searchParams.get("safetyLevel"); // HIGH | MEDIUM | LOW

    const where: any = {};
    if (city) where.city = city;
    if (minBudget) where.pricePerMonth = { ...(where.pricePerMonth || {}), gte: Number(minBudget) };
    if (maxBudget) where.pricePerMonth = { ...(where.pricePerMonth || {}), lte: Number(maxBudget) };
    if (roomType) where.roomType = roomType;
    if (gender) where.gender = gender;
    if (verifiedOnly) where.isVerified = true;

    const hostelsDb = await prisma.hostel.findMany({
      where,
      include: {
        safetyFeature: true
      }
    });

    let hostels: Hostel[] = hostelsDb.map((h) => {
      const safetyScore = h.safetyFeature
        ? calculateSafetyScore({
            hasCCTV: h.safetyFeature.hasCCTV,
            hasBiometric: h.safetyFeature.hasBiometric,
            hasFemaleFloor: h.safetyFeature.hasFemaleFloor,
            hasSecurityGuard: h.safetyFeature.hasSecurityGuard,
            hasEmergencyContact: h.safetyFeature.hasEmergencyContact
          })
        : 0;

      return {
        id: h.id,
        name: h.name,
        city: h.city,
        address: h.address,
        pricePerMonth: h.pricePerMonth,
        roomType: h.roomType as RoomType,
        gender: h.gender as GenderType,
        isVerified: h.isVerified,
        rating: h.rating,
        reviewCount: h.reviewCount,
        safetyScore,
        photo: h.photo || "",
        whatsapp: h.whatsapp,
        description: h.description || undefined
      };
    });

    if (safetyLevel) {
      hostels = hostels.filter((h) => {
        if (h.safetyScore >= 80) return safetyLevel === "HIGH";
        if (h.safetyScore >= 50) return safetyLevel === "MEDIUM";
        return safetyLevel === "LOW";
      });
    }

    return NextResponse.json<ApiResponse<Hostel[]>>(
      { success: true, data: hostels },
      { status: 200 }
    );
  } catch (error) {
    console.error("[API Error] /api/hostels GET", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createHostelSchema.parse(body);

    const hostel = await prisma.hostel.create({
      data: {
        name: parsed.name,
        city: parsed.city,
        address: parsed.address,
        pricePerMonth: parsed.pricePerMonth,
        roomType: parsed.roomType,
        gender: parsed.gender,
        isVerified: parsed.isVerified,
        photo: parsed.photo,
        whatsapp: parsed.whatsapp,
        description: parsed.description,
        ownerId: parsed.ownerId || ""
      }
    });

    return NextResponse.json<ApiResponse<{ id: string }>>(
      { success: true, data: { id: hostel.id } },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      );
    }
    console.error("[API Error] /api/hostels POST", error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

