import BaseButton from "@/components/base-button";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { InvoiceType } from "@/types";
import { ENV } from "@/utils/variables";
import {
  DownloadCloudIcon,
  Eye,
  FileInput,
  FileOutput,
  FilePlus2,
  MoveLeft,
  Printer,
  Upload,
} from "lucide-react";
import { useMemo } from "react";
import { UseFormReturn } from "react-hook-form";
import FinalPdf from "./final-pdf";
import InvoiceTemplate from "./invoice-template";

interface PreviewProps {
  form: UseFormReturn<InvoiceType>;
  invoicePdfLoading: boolean;
  invoicePdf: Blob | null;
  setInvoicePdf: (pdf: Blob | null) => void;
}

export default function Preview({
  form,
  invoicePdfLoading,
  invoicePdf,
  setInvoicePdf,
}: PreviewProps) {
  const watch = form.watch();

  const pdfUrl = useMemo(() => {
    if (!invoicePdf) {
      return null;
    }
    return window.URL.createObjectURL(invoicePdf);
  }, [invoicePdf]);

  const previewPdfInTab = () => {
    if (pdfUrl) {
      window.open(pdfUrl, "_blank");
    }
  };

  const removeFinalPdf = () => {
    setInvoicePdf(null);
  };

  const downloadPdf = () => {
    if (pdfUrl) {
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = "invoice.pdf";
      link.click();
    }
  };

  const printPdf = () => {
    if (pdfUrl) {
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      iframe.src = pdfUrl;
      document.body.appendChild(iframe);
      iframe.contentWindow?.print();
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>{pdfUrl ? "Final Invoice" : "Preview"}</CardTitle>
        <CardDescription>
          This is how your invoice will look like
        </CardDescription>
      </CardHeader>
      <CardContent>
        {pdfUrl && (
          <BaseButton
            variant={"ghost"}
            size="sm"
            onClick={removeFinalPdf}
            className="mb-3"
          >
            <MoveLeft className="h-5 w-5" />
            Back to Live Preview
          </BaseButton>
        )}
        <div className={cn("my-1 rounded-xl", pdfUrl ? "" : "border")}>
          {pdfUrl ? (
            <FinalPdf pdfUrl={pdfUrl} />
          ) : (
            <InvoiceTemplate data={watch} />
          )}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {pdfUrl ? (
            <>
              <BaseButton
                tooltipLabel="Preview invoice in new tab"
                onClick={previewPdfInTab}
                size="sm"
                variant={"outline"}
              >
                <Eye className="h-5 w-5" />
                Preview
              </BaseButton>
              <BaseButton
                tooltipLabel="Download invoice PDF"
                onClick={downloadPdf}
                size="sm"
                variant={"outline"}
              >
                <DownloadCloudIcon className="h-5 w-5" />
                Download
              </BaseButton>
              <BaseButton
                tooltipLabel="Print invoice"
                onClick={printPdf}
                size="sm"
                variant={"outline"}
              >
                <Printer className="h-5 w-5" />
                Print
              </BaseButton>
            </>
          ) : (
            <>
              <Button variant="outline" type="button">
                <FileInput /> Load Invoice
              </Button>
              <Button variant="outline" type="button">
                <Upload /> Export Invoice
              </Button>
              {ENV === "production" && (
                <Button
                  variant="outline"
                  type="reset"
                  onClick={() => form.reset()}
                >
                  <FilePlus2 /> New Invoice
                </Button>
              )}
              <Button type="submit" isLoading={invoicePdfLoading}>
                <FileOutput /> Generate PDF
              </Button>
            </>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
