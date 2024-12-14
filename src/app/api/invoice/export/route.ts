import { exportInvoiceService } from "@/services/export-pdf-service";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const result = await exportInvoiceService(req);
  return result;
}
