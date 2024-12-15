"use client";

import BaseButton from "@/components/base-button";
import InvoiceExportModal from "@/components/modals/invoice-export-modal";
import InvoiceLoaderModal from "@/components/modals/invoice-loader-modal";
import SendPdfToEmailModal from "@/components/modals/send-pdf-to-email-modal";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { InvoiceType } from "@/types";
import {
  Bookmark,
  BookmarkCheck,
  DownloadCloudIcon,
  Eye,
  FileInput,
  FileOutput,
  FilePlus2,
  Mail,
  Printer,
  Upload,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import NewInvoiceAlert from "./new-invoice-alert";

interface ActionsProps {
  className?: string;
}

export default function Actions({ className }: ActionsProps) {
  const {
    formValues,
    invoicePdf,
    invoicePdfLoading,
    saveInvoice,
    previewPdfInTab,
    printPdf,
    savedInvoices,
    downloadPdf,
    areAllFieldsEmpty,
    sendPdfToMail,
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
    <div className={cn("flex w-full flex-col gap-6", className)}>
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
            <SendPdfToEmailModal sendPdfToMail={sendPdfToMail}>
              <BaseButton
                tooltipLabel="Send invoice PDF to mail"
                size="sm"
                variant={"outline"}
              >
                <Mail className="h-4 w-4" />
                {t("actions.send")}
              </BaseButton>
            </SendPdfToEmailModal>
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
            <NewInvoiceAlert>
              <BaseButton
                variant="outline"
                tooltipLabel="New Invoice (Clear all fields)"
                type="reset"
                onClick={() => reset()}
              >
                <FilePlus2 /> {t("actions.new")}
              </BaseButton>
            </NewInvoiceAlert>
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
    </div>
  );
}
