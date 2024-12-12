import { NextRequest } from "next/server";

import { generatePdfService } from "@/services/generate-pdf-service";

export async function POST(req: NextRequest) {
  const result = await generatePdfService(req);
  return result;
}
