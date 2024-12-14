"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useExportInvoice } from "@/hooks/use-export-invoice";
import { ExportTypes, InvoiceType } from "@/types";
import { useTranslations } from "next-intl";
import { useState } from "react";

type InvoiceExportModalType = {
  children: React.ReactNode;
  values: InvoiceType;
};

export default function InvoiceExportModal({
  children,
  values,
}: InvoiceExportModalType) {
  const t = useTranslations("form.preview");

  const [open, setOpen] = useState(false);

  const { exportInvoice, isLoading } = useExportInvoice();

  const exportInvoiceAs = async (exportAs: ExportTypes) => {
    await exportInvoice(exportAs, values);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("exportModal.title")}</DialogTitle>
          <DialogDescription>{t("exportModal.description")}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.JSON)}
          >
            {t("exportModal.options.json")}
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.CSV)}
          >
            {t("exportModal.options.csv")}
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.XML)}
          >
            {t("exportModal.options.xml")}
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.XLSX)}
          >
            {t("exportModal.options.xlsx")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
