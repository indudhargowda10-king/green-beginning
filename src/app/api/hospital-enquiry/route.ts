import { NextRequest, NextResponse } from "next/server";
import { getServerSiteConfig } from "@/lib/config";
import {
  validateHospitalEnquiry,
  type HospitalEnquiryInput,
} from "@/lib/validation";

export async function POST(request: NextRequest) {
  const config = getServerSiteConfig();

  let body: HospitalEnquiryInput;
  try {
    body = (await request.json()) as HospitalEnquiryInput;
  } catch {
    return NextResponse.json(
      { accepted: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateHospitalEnquiry({
    hospitalName: body.hospitalName || "",
    address: body.address || "",
    coordinator: body.coordinator || "",
    phone: body.phone || "",
    email: body.email || "",
  });

  if (!validation.valid) {
    return NextResponse.json(
      { accepted: false, errors: validation.errors },
      { status: 400 }
    );
  }

  if (
    !config.isHospitalEnquiryConfigured ||
    !process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL
  ) {
    return NextResponse.json(
      {
        accepted: false,
        configured: false,
        error:
          "Hospital partnership submission endpoint is not configured yet.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(process.env.HOSPITAL_ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "green-beginning-hospital-partner",
        submittedAt: new Date().toISOString(),
        ...validation.data,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          accepted: false,
          configured: true,
          error: "The partnership enquiry destination returned an error.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ accepted: true, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        accepted: false,
        configured: true,
        error: "Unable to reach the partnership enquiry destination.",
      },
      { status: 502 }
    );
  }
}
