"use client";

import DialogHelper from "@/components/dialog-helper";
import { Button } from "@/components/ui/button";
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
    <DialogHelper
      trigger={children}
      title={t("exportModal.title")}
      description={t("exportModal.description")}
      open={open}
      setOpen={setOpen}
    >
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
    </DialogHelper>
  );
}
