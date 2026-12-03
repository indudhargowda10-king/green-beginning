import { NextRequest, NextResponse } from "next/server";
import { getServerSiteConfig } from "@/lib/config";
import { validateFeedbackForm, type FeedbackFormInput } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const config = getServerSiteConfig();

  let body: FeedbackFormInput;
  try {
    body = (await request.json()) as FeedbackFormInput;
  } catch {
    return NextResponse.json(
      { accepted: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateFeedbackForm({
    fit: body.fit || "",
    comfort: body.comfort || "",
    overallExperience: body.overallExperience || "",
    diaperSize: body.diaperSize,
    comments: body.comments,
    wantsReply: Boolean(body.wantsReply),
    contactName: body.contactName,
    contactDetail: body.contactDetail,
  });

  if (!validation.valid) {
    return NextResponse.json(
      { accepted: false, errors: validation.errors },
      { status: 400 }
    );
  }

  if (!config.isFeedbackConfigured || !process.env.FEEDBACK_WEBHOOK_URL) {
    return NextResponse.json(
      {
        accepted: false,
        configured: false,
        error:
          "Live feedback submissions are disabled in preview until a destination endpoint is configured.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(process.env.FEEDBACK_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "green-beginning-nappee-trial",
        submittedAt: new Date().toISOString(),
        ...validation.data,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          accepted: false,
          configured: true,
          error: "The feedback destination could not accept the submission.",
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
        error: "Network error reaching the configured feedback destination.",
      },
      { status: 502 }
    );
  }
}
