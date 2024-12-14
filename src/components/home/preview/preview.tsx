import BaseButton from "@/components/base-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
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
  const isMobile = useIsMobile();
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
      link.download = `invoice-${watch.details.invoiceNumber}.pdf`;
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
          {pdfUrl
            ? "This is how your final invoice looks like"
            : "This is how your invoice will look like"}
        </CardDescription>
      </CardHeader>
      <CardContent className={cn(pdfUrl && !isMobile ? "" : "p-0")}>
        {pdfUrl && (
          <BaseButton
            variant={"link"}
            tooltipLabel="Back to live preview"
            size="sm"
            onClick={removeFinalPdf}
            className={cn("mb-3", pdfUrl && !isMobile ? "" : "p-6")}
          >
            <MoveLeft className="h-5 w-5" />
            Back to Live Preview
          </BaseButton>
        )}
        <div
          className={cn("my-1 rounded-xl", pdfUrl && !isMobile ? "border" : "")}
        >
          {pdfUrl ? (
            <>
              {isMobile ? (
                <div className="flex min-h-[25rem] flex-col items-center justify-center gap-4 text-balance text-center">
                  <h2 className="font-bold text-destructive">
                    Generated PDF Preview is not available on mobile devices due
                    to browser restrictions..! 📱
                  </h2>
                  <p className="text-sm">
                    But you can download the PDF and view it on your device 📄
                  </p>
                </div>
              ) : (
                <FinalPdf pdfUrl={pdfUrl} />
              )}
            </>
          ) : (
            <InvoiceTemplate data={watch} />
          )}
        </div>
      </CardContent>
      <CardFooter className="flex w-full flex-col gap-6">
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
                className={cn(isMobile && "hidden")}
              >
                <Printer className="h-5 w-5" />
                Print
              </BaseButton>
            </>
          ) : (
            <>
              <BaseButton
                tooltipLabel="Load Invoice from file"
                variant="outline"
                type="button"
              >
                <FileInput /> Load Invoice
              </BaseButton>
              <BaseButton
                tooltipLabel="Export Invoice to file"
                variant="outline"
                type="button"
              >
                <Upload /> Export Invoice
              </BaseButton>
              {ENV === "production" && (
                <BaseButton
                  variant="outline"
                  tooltipLabel="New Invoice (Clear all fields)"
                  type="reset"
                  onClick={() => form.reset()}
                >
                  <FilePlus2 /> New Invoice
                </BaseButton>
              )}
              <BaseButton
                type="submit"
                loading={invoicePdfLoading}
                loadingText="Generating PDF..."
                tooltipLabel="Generate PDF from invoice"
              >
                <FileOutput /> Generate PDF
              </BaseButton>
            </>
          )}
        </div>
        {pdfUrl && (
          <div className="text-left">
            <p className="text-xs text-muted-foreground">
              * PDF will be removed once you refresh the page
            </p>
            <p className="text-xs text-muted-foreground">
              * If PDF is not generated, please try again or check your internet
            </p>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
