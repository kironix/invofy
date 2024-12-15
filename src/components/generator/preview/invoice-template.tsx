"use client";

import { useInvoiceContext } from "@/contexts/invoice-context";
import { InvoiceType } from "@/types";
import { CircleAlert } from "lucide-react";
import FinalInvoicePdf from "./final-invoice-pdf";

interface InvoiceTemplateProps {
  data: InvoiceType;
}

export default function InvoiceTemplate({ data }: InvoiceTemplateProps) {
  const { areAllFieldsEmpty } = useInvoiceContext();

  return areAllFieldsEmpty ? (
    <FinalInvoicePdf data={data} />
  ) : (
    <div className="flex min-h-[60rem] flex-col items-center justify-center gap-5 rounded-xl bg-muted p-4 sm:p-10">
      <CircleAlert size={100} className="text-destructive" />
      <h1 className="text-balance text-center font-semibold text-muted-foreground">
        Please fill in all the required fields to preview/generate the invoice.
      </h1>
    </div>
  );
}
