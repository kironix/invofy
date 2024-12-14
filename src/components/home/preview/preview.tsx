"use client";

import BaseButton from "@/components/base-button";
import InvoiceExportModal from "@/components/modals/invoice-export-modal";
import InvoiceLoaderModal from "@/components/modals/invoice-loader-modal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { InvoiceType } from "@/types";
import { ENV } from "@/utils/variables";
import {
  Bookmark,
  BookmarkCheck,
  DownloadCloudIcon,
  Eye,
  FileInput,
  FileOutput,
  FilePlus2,
  MoveLeft,
  Printer,
  Upload,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import InvoiceTemplate from "./invoice-template";
import PdfViewer from "./pdf-viewer";

export default function Preview() {
  const {
    formValues,
    invoicePdf,
    invoicePdfLoading,
    saveInvoice,
    previewPdfInTab,
    printPdf,
    savedInvoices,
    removeFinalPdf,
    downloadPdf,
    areAllFieldsEmpty,
  } = useInvoiceContext();

  const t = useTranslations("form.preview");

  const isMobile = useIsMobile();
  const { watch, reset } = useFormContext<InvoiceType>();

  const values = watch();

  const existingInvoiceIndex = savedInvoices.findIndex(
    (invoice: InvoiceType) => {
      return invoice.details.invoiceNumber === formValues.details.invoiceNumber;
    },
  );

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>
          {invoicePdf.size > 0 ? t("finalTitle") : t("liveTitle")}
        </CardTitle>
        <CardDescription>
          {invoicePdf.size > 0 ? t("finalDescription") : t("liveDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent
        className={cn(invoicePdf.size > 0 && !isMobile ? "" : "p-0")}
      >
        {invoicePdf.size > 0 && (
          <Button
            variant={"link"}
            size="sm"
            onClick={removeFinalPdf}
            className={cn(
              "mb-3 pl-0",
              invoicePdf.size > 0 && !isMobile ? "" : "p-6",
            )}
          >
            <MoveLeft className="h-5 w-5" />
            {t("backToLive")}
          </Button>
        )}
        <div
          className={cn(
            "mb-6 mt-1",
            invoicePdf.size > 0 ? "" : "mx-6 rounded-xl border",
          )}
        >
          {invoicePdf.size > 0 ? (
            isMobile ? (
              <div className="flex min-h-[25rem] flex-col items-center justify-center gap-4 text-balance text-center">
                <h2 className="font-bold">{t("warning.title")} 📱</h2>
                <p className="text-sm">{t("warning.description")} 📄</p>
              </div>
            ) : (
              <PdfViewer invoicePdf={invoicePdf} />
            )
          ) : (
            <InvoiceTemplate data={values} />
          )}
        </div>
      </CardContent>
      <CardFooter className="flex w-full flex-col gap-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {invoicePdf.size > 0 ? (
            <>
              <BaseButton
                tooltipLabel="Preview invoice in new tab"
                onClick={previewPdfInTab}
                size="sm"
                variant={"outline"}
              >
                <Eye className="h-5 w-5" />
                {t("actions.preview")}
              </BaseButton>
              <BaseButton
                tooltipLabel="Download invoice PDF"
                onClick={downloadPdf}
                size="sm"
                variant={"outline"}
              >
                <DownloadCloudIcon className="h-5 w-5" />
                {t("actions.download")}
              </BaseButton>
              <BaseButton
                tooltipLabel="Save invoice"
                onClick={saveInvoice}
                size="sm"
                variant={"outline"}
                disabled={existingInvoiceIndex > -1}
              >
                {existingInvoiceIndex > -1 ? (
                  <BookmarkCheck className="h-5 w-5" />
                ) : (
                  <Bookmark className="h-5 w-5" />
                )}
                {existingInvoiceIndex > -1
                  ? t("actions.saved")
                  : t("actions.save")}
              </BaseButton>
              <BaseButton
                tooltipLabel="Print invoice"
                onClick={printPdf}
                size="sm"
                variant={"outline"}
                className={cn(isMobile && "hidden")}
              >
                <Printer className="h-5 w-5" />
                {t("actions.print")}
              </BaseButton>
            </>
          ) : (
            <>
              <InvoiceLoaderModal>
                <BaseButton
                  tooltipLabel="Load Invoice from file"
                  variant="outline"
                  type="button"
                >
                  <FileInput /> {t("actions.load")}
                </BaseButton>
              </InvoiceLoaderModal>
              <InvoiceExportModal values={values}>
                <BaseButton
                  tooltipLabel="Export Invoice to file"
                  variant="outline"
                  type="button"
                  disabled={!areAllFieldsEmpty}
                >
                  <Upload /> {t("actions.export")}
                </BaseButton>
              </InvoiceExportModal>
              {ENV === "production" && (
                <BaseButton
                  variant="outline"
                  tooltipLabel="New Invoice (Clear all fields)"
                  type="reset"
                  onClick={() => reset()}
                >
                  <FilePlus2 /> {t("actions.new")}
                </BaseButton>
              )}
              <BaseButton
                type="submit"
                loading={invoicePdfLoading}
                loadingText={t("actions.generating")}
                tooltipLabel="Generate PDF from invoice"
                disabled={!areAllFieldsEmpty}
              >
                <FileOutput /> {t("actions.generate")}
              </BaseButton>
            </>
          )}
        </div>
        {invoicePdf.size > 0 && (
          <div className="text-left">
            <p className="text-xs text-muted-foreground">* {t("info.one")}</p>
            <p className="text-xs text-muted-foreground">* {t("info.two")}</p>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
