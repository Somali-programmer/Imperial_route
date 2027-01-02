import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { travelEnquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = travelEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `IR-TRV-${randomUUID().slice(0, 8).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        mode: "development-preview",
        message:
          "Your travel enquiry was validated and received in preview mode. No external database is connected yet. This enquiry does not constitute a confirmed flight, hotel reservation, tour booking, or visa approval.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your enquiry. Please check your input and try again.",
      },
      { status: 400 }
    );
  }
}
