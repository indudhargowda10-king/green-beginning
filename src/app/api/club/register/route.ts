import { NextRequest, NextResponse } from "next/server";
import {
  generateMembershipId,
  validateClubRegistration,
} from "@/lib/baby-club";

/**
 * Server-side Baby Club registration route for Node/Vercel deployments.
 * Stays in unconfigured preview mode (HTTP 503) until `CLUB_API_URL` is connected.
 */
export async function POST(request: NextRequest) {
  let body: {
    parentName?: string;
    contact?: string;
    babyName?: string;
    babyBirthDate?: string;
    preferredSize?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { accepted: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateClubRegistration({
    parentName: body.parentName || "",
    contact: body.contact,
    preferredSize: body.preferredSize || "",
  });

  if (!validation.valid) {
    return NextResponse.json(
      { accepted: false, errors: validation.errors },
      { status: 400 }
    );
  }

  const clubApiUrl = process.env.CLUB_API_URL?.trim();
  if (!clubApiUrl) {
    return NextResponse.json(
      {
        accepted: false,
        configured: false,
        suggestedMemberId: generateMembershipId(body.parentName || "NBC"),
        error:
          "Live Baby Club backend is not configured; using on-device interactive preview mode.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(`${clubApiUrl}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { accepted: false, configured: true, error: "Club service unavailable." },
        { status: 502 }
      );
    }

    const data = (await upstream.json()) as Record<string, unknown>;
    return NextResponse.json(
      { accepted: true, configured: true, member: data },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { accepted: false, configured: true, error: "Network error reaching Club API." },
      { status: 502 }
    );
  }
}
