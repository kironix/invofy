import BaseButton from "@/components/base-button";
import InvoiceExportModal from "@/components/modals/invoice-export-modal";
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
  const values = form.watch();

  const previewPdfInTab = () => {
    if (invoicePdf) {
      const url = window.URL.createObjectURL(invoicePdf);
      window.open(url, "_blank");
    }
  };

  const removeFinalPdf = () => {
    setInvoicePdf(null);
  };

  const downloadPdf = () => {
    if (invoicePdf) {
      const pdfUrl = URL.createObjectURL(invoicePdf);
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = `invoice-${values.details.invoiceNumber}.pdf`;
      link.click();

      window.URL.revokeObjectURL(pdfUrl);
    }
  };

  const printPdf = () => {
    if (invoicePdf) {
      const pdfUrl = URL.createObjectURL(invoicePdf);
      const printWindow = window.open(pdfUrl, "_blank");
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    }
  };

  //   const saveInvoice = () => {
  //           if (invoicePdf) {
  //               // If get values function is provided, allow to save the invoice
  //               if (getValues) {
  //                   // Retrieve the existing array from local storage or initialize an empty array
  //                   const savedInvoicesJSON = localStorage.getItem("savedInvoices");
  //                   const savedInvoices = savedInvoicesJSON
  //                       ? JSON.parse(savedInvoicesJSON)
  //                       : [];

  //                   const updatedDate = new Date().toLocaleDateString(
  //                       "en-US",
  //                       SHORT_DATE_OPTIONS
  //                   );

  //                   const formValues = getValues();
  //                   formValues.details.updatedAt = updatedDate;

  //                   const existingInvoiceIndex = savedInvoices.findIndex(
  //                       (invoice: InvoiceType) => {
  //                           return (
  //                               invoice.details.invoiceNumber ===
  //                               formValues.details.invoiceNumber
  //                           );
  //                       }
  //                   );

  //                   // If invoice already exists
  //                   if (existingInvoiceIndex !== -1) {
  //                       savedInvoices[existingInvoiceIndex] = formValues;

  //                       // Toast
  //                       modifiedInvoiceSuccess();
  //                   } else {
  //                       // Add the form values to the array
  //                       savedInvoices.push(formValues);

  //                       // Toast
  //                       saveInvoiceSuccess();
  //                   }

  //                   localStorage.setItem(
  //                       "savedInvoices",
  //                       JSON.stringify(savedInvoices)
  //                   );

  //                   setSavedInvoices(savedInvoices);
  //               }
  //           }
  //       };

  //   const deleteInvoice = (index: number) => {
  //           if (index >= 0 && index < savedInvoices.length) {
  //               const updatedInvoices = [...savedInvoices];
  //               updatedInvoices.splice(index, 1);
  //               setSavedInvoices(updatedInvoices);

  //               const updatedInvoicesJSON = JSON.stringify(updatedInvoices);

  //               localStorage.setItem("savedInvoices", updatedInvoicesJSON);
  //           }
  //       };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>{invoicePdf ? "Final Invoice" : "Preview"}</CardTitle>
        <CardDescription>
          {invoicePdf
            ? "This is how your final invoice looks like"
            : "This is how your invoice will look like"}
        </CardDescription>
      </CardHeader>
      <CardContent className={cn(invoicePdf && !isMobile ? "" : "p-0")}>
        {invoicePdf && (
          <BaseButton
            variant={"link"}
            tooltipLabel="Back to live preview"
            size="sm"
            onClick={removeFinalPdf}
            className={cn("mb-3", invoicePdf && !isMobile ? "" : "p-6")}
          >
            <MoveLeft className="h-5 w-5" />
            Back to Live Preview
          </BaseButton>
        )}
        <div
          className={cn(
            "my-1 rounded-xl",
            invoicePdf && !isMobile ? "border" : "",
          )}
        >
          {invoicePdf ? (
            <>
              {isMobile ? (
                <div className="flex min-h-[25rem] flex-col items-center justify-center gap-4 text-balance text-center">
                  <h2 className="font-bold">
                    Generated PDF Preview is not available on mobile devices due
                    to browser restrictions..! 📱
                  </h2>
                  <p className="text-sm">
                    But you can download the PDF and view it on your device 📄
                  </p>
                </div>
              ) : (
                <FinalPdf invoicePdf={invoicePdf} />
              )}
            </>
          ) : (
            <InvoiceTemplate data={values} />
          )}
        </div>
      </CardContent>
      <CardFooter className="flex w-full flex-col gap-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {invoicePdf ? (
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
              <InvoiceExportModal values={values}>
                <BaseButton
                  tooltipLabel="Export Invoice to file"
                  variant="outline"
                  type="button"
                >
                  <Upload /> Export Invoice
                </BaseButton>
              </InvoiceExportModal>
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
                loadingText="Generating..."
                tooltipLabel="Generate PDF from invoice"
              >
                <FileOutput /> Generate PDF
              </BaseButton>
            </>
          )}
        </div>
        {invoicePdf && (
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
