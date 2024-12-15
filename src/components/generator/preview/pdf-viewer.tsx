"use client";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useMemo } from "react";

interface FinalPdfProps {
  invoicePdf: Blob | null;
}

export default function PdfViewer({ invoicePdf }: FinalPdfProps) {
  const pdfUrl = useMemo(() => {
    if (!invoicePdf) {
      return null;
    }
    return window.URL.createObjectURL(invoicePdf);
  }, [invoicePdf]);

  return (
    <>
      <AspectRatio ratio={1 / 1.4}>
        <iframe
          className="h-full w-full rounded-xl border-0"
          src={`${pdfUrl}#toolbar=0`}
        />
      </AspectRatio>
    </>
  );
}
