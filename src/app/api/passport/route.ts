import { NextRequest, NextResponse } from "next/server";
import { getServerSiteConfig } from "@/lib/config";
import { validatePassportCode } from "@/lib/validation";
import type { PassportRecord } from "@/data/passport";

const ALLOWED_STATUSES = new Set([
  "Awaiting planting",
  "Planted",
  "Growth update available",
]);

/**
 * Strips any accidental baby or family PII before returning passport records.
 */
function sanitizePassportPayload(raw: Record<string, unknown>): PassportRecord | null {
  const treeId = typeof raw.treeId === "string" ? raw.treeId : "";
  const status = typeof raw.status === "string" ? raw.status : "";
  if (!treeId || !ALLOWED_STATUSES.has(status)) {
    return null;
  }

  return {
    treeId,
    status: status as PassportRecord["status"],
    species: typeof raw.species === "string" ? raw.species : undefined,
    scientificName:
      typeof raw.scientificName === "string" ? raw.scientificName : undefined,
    plantingDate:
      typeof raw.plantingDate === "string" ? raw.plantingDate : undefined,
    generalArea:
      typeof raw.generalArea === "string" ? raw.generalArea : undefined,
    careNote: typeof raw.careNote === "string" ? raw.careNote : undefined,
    photos: Array.isArray(raw.photos) ? raw.photos : [],
    isSample: false,
  };
}

export async function POST(request: NextRequest) {
  const config = getServerSiteConfig();

  if (!config.isPassportBackendConfigured || !process.env.PASSPORT_API_URL) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Live hospital passport lookup is currently disabled because no backend endpoint is configured.",
      },
      { status: 503 }
    );
  }

  let body: { code?: string };
  try {
    body = (await request.json()) as { code?: string };
  } catch {
    return NextResponse.json(
      { configured: true, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const check = validatePassportCode(body.code || "");
  if (!check.valid) {
    return NextResponse.json(
      { configured: true, error: check.error || "Invalid access code." },
      { status: 400 }
    );
  }

  try {
    const upstream = await fetch(process.env.PASSPORT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.PASSPORT_API_TOKEN
          ? { Authorization: `Bearer ${process.env.PASSPORT_API_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({ code: check.normalized }),
      cache: "no-store",
    });

    if (upstream.status === 404) {
      return NextResponse.json(
        {
          configured: true,
          found: false,
          error:
            "No tree record matched that access code. Please re-check your hospital card.",
        },
        { status: 404 }
      );
    }

    if (!upstream.ok) {
      return NextResponse.json(
        {
          configured: true,
          error: "Unable to verify access code right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    const raw = (await upstream.json()) as Record<string, unknown>;
    const sanitized = sanitizePassportPayload(raw);
    if (!sanitized) {
      return NextResponse.json(
        { configured: true, error: "Received incomplete passport record." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { configured: true, found: true, record: sanitized },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, private",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        configured: true,
        error: "Unable to reach the passport service right now.",
      },
      { status: 502 }
    );
  }
}
