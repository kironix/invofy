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
import { useState } from "react";

type InvoiceExportModalType = {
  children: React.ReactNode;
  values: InvoiceType;
};

export default function InvoiceExportModal({
  children,
  values,
}: InvoiceExportModalType) {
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
          <DialogTitle>Export the invoice</DialogTitle>
          <DialogDescription>
            Please select export option for your invoice
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.JSON)}
          >
            Export as JSON
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.CSV)}
          >
            Export as CSV
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.XML)}
          >
            Export as XML
          </Button>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => exportInvoiceAs(ExportTypes.XLSX)}
          >
            Export as XLSX
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
