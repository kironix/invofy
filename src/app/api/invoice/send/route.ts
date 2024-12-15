import { NextRequest, NextResponse } from "next/server";

import { sendPdfToEmailService } from "@/services/send-pdf-to-email-service";

export async function POST(req: NextRequest) {
  try {
    const emailSent = await sendPdfToEmailService(req);

    if (emailSent) {
      return new NextResponse("Email sent successfully", {
        status: 200,
      });
    } else {
      return new NextResponse("Failed to send email", {
        status: 500,
      });
    }
  } catch (err) {
    console.log(err);
    return new NextResponse("Failed to send email", { status: 500 });
  }
}
