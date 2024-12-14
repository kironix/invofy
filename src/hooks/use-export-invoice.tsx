import { ExportTypes, InvoiceType } from "@/types";
import { EXPORT_INVOICE_API } from "@/utils/variables";
import { useCallback, useState } from "react";

export const useExportInvoice = () => {
  const [isLoading, setIsLoading] = useState(false);

  const exportInvoice = useCallback(
    async (exportAs: ExportTypes, formValues: InvoiceType) => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${EXPORT_INVOICE_API}?format=${exportAs}`,
          {
            method: "POST",
            body: JSON.stringify(formValues),
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to export invoice");
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `invoice-${formValues.details.invoiceNumber}.${exportAs.toLowerCase()}`;
        a.click();
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error downloading:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return { exportInvoice, isLoading };
};
