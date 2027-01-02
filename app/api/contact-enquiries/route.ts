import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactEnquirySchema.safeParse(body);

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

    const referenceId = `IR-MSG-${randomUUID().slice(0, 8).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        mode: "development-preview",
        message:
          "Your message was validated and received in preview mode. No external database or email delivery is connected yet.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your message. Please check your input and try again.",
      },
      { status: 400 }
    );
  }
}
