"use client";

import useToasts from "@/hooks/use-toasts";
import { exportInvoice } from "@/services/export-invoice";
import { ExportTypes, InvoiceType } from "@/types";
import {
  FORM_DEFAULT_VALUES,
  GENERATE_PDF_API,
  SEND_PDF_API,
  skipFields,
} from "@/utils/variables";
import { useRouter } from "next/navigation";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useFormContext } from "react-hook-form";

const defaultInvoiceContext = {
  formValues: {} as InvoiceType,
  invoicePdf: new Blob(),
  invoicePdfLoading: false,
  savedInvoices: [] as InvoiceType[],
  pdfUrl: null as string | null,
  onFormSubmit: (values: InvoiceType) => {},
  newInvoice: () => {},
  generatePdf: async (data: InvoiceType) => {},
  removeFinalPdf: () => {},
  downloadPdf: () => {},
  printPdf: () => {},
  previewPdfInTab: () => {},
  saveInvoice: () => {},
  deleteInvoice: (index: number) => {},
  sendPdfToMail: (email: string[]): Promise<void> => Promise.resolve(),
  exportInvoiceAs: (exportAs: ExportTypes) => {},
  areAllFieldsEmpty: false,
  fillPercentage: 0,
};

export const InvoiceContext = createContext(defaultInvoiceContext);

export const useInvoiceContext = () => {
  return useContext(InvoiceContext);
};

type InvoiceContextProviderProps = {
  children: React.ReactNode;
};

export const InvoiceContextProvider = ({
  children,
}: InvoiceContextProviderProps) => {
  const router = useRouter();

  const {
    newInvoiceSuccess,
    pdfGenerationSuccess,
    saveInvoiceSuccess,
    modifiedInvoiceSuccess,
    sendPdfSuccess,
    sendPdfError,
  } = useToasts();

  const { getValues, reset } = useFormContext<InvoiceType>();

  const [invoicePdf, setInvoicePdf] = useState<Blob>(new Blob());
  const [invoicePdfLoading, setInvoicePdfLoading] = useState<boolean>(false);

  const [savedInvoices, setSavedInvoices] = useState<InvoiceType[]>([]);

  useEffect(() => {
    let savedInvoicesDefault;
    if (typeof window !== undefined) {
      const savedInvoicesJSON = window.localStorage.getItem("savedInvoices");
      savedInvoicesDefault = savedInvoicesJSON
        ? JSON.parse(savedInvoicesJSON)
        : [];
      setSavedInvoices(savedInvoicesDefault);
    }
  }, []);

  const pdfUrl = useMemo(() => {
    if (invoicePdf.size > 0) {
      return window.URL.createObjectURL(invoicePdf);
    }
    return null;
  }, [invoicePdf]);

  const onFormSubmit = async (data: InvoiceType) => {
    await generatePdf(data);
  };

  const newInvoice = () => {
    reset(FORM_DEFAULT_VALUES);
    setInvoicePdf(new Blob());
    router.refresh();
    newInvoiceSuccess();
  };

  const generatePdf = useCallback(async (data: InvoiceType) => {
    setInvoicePdfLoading(true);

    try {
      const response = await fetch(GENERATE_PDF_API, {
        method: "POST",
        body: JSON.stringify(data),
      });

      const result = await response.blob();
      setInvoicePdf(result);

      if (result.size > 0) {
        pdfGenerationSuccess();
      }
    } catch (err) {
      console.log(err);
    } finally {
      setInvoicePdfLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const removeFinalPdf = () => {
    setInvoicePdf(new Blob());
  };

  const previewPdfInTab = () => {
    if (invoicePdf) {
      const url = window.URL.createObjectURL(invoicePdf);
      window.open(url, "_blank");
    }
  };

  const downloadPdf = () => {
    if (invoicePdf instanceof Blob && invoicePdf.size > 0) {
      const url = window.URL.createObjectURL(invoicePdf);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        `invoice-${getValues().details.invoiceNumber}.pdf` || "invoice.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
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

  const saveInvoice = () => {
    if (invoicePdf) {
      if (getValues) {
        const savedInvoicesJSON = localStorage.getItem("savedInvoices");
        const savedInvoices = savedInvoicesJSON
          ? JSON.parse(savedInvoicesJSON)
          : [];

        const formValues = getValues();
        formValues.details.updatedAt = new Date().toISOString();

        const existingInvoiceIndex = savedInvoices.findIndex(
          (invoice: InvoiceType) => {
            return (
              invoice.details.invoiceNumber === formValues.details.invoiceNumber
            );
          },
        );

        if (existingInvoiceIndex !== -1) {
          savedInvoices[existingInvoiceIndex] = formValues;
          modifiedInvoiceSuccess();
        } else {
          savedInvoices.push(formValues);
          saveInvoiceSuccess();
        }

        localStorage.setItem("savedInvoices", JSON.stringify(savedInvoices));

        setSavedInvoices(savedInvoices);
      }
    }
  };

  const deleteInvoice = (index: number) => {
    if (index >= 0 && index < savedInvoices.length) {
      const updatedInvoices = [...savedInvoices];
      updatedInvoices.splice(index, 1);
      setSavedInvoices(updatedInvoices);

      const updatedInvoicesJSON = JSON.stringify(updatedInvoices);

      localStorage.setItem("savedInvoices", updatedInvoicesJSON);
    }
  };

  const sendPdfToMail = async (emails: string[]) => {
    const fd = new FormData();
    fd.append("emails", JSON.stringify(emails));
    fd.append(
      "invoicePdf",
      invoicePdf,
      `invoice-${getValues().details.invoiceNumber}.pdf`,
    );
    fd.append("invoiceNumber", getValues().details.invoiceNumber);

    try {
      const res = await fetch(SEND_PDF_API, {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        sendPdfSuccess();
      } else {
        sendPdfError({ emails, sendPdfToMail });
      }
    } catch (error) {
      sendPdfError({ emails, sendPdfToMail });
    }
  };

  const exportInvoiceAs = (exportAs: ExportTypes) => {
    const formValues = getValues();
    exportInvoice(exportAs, formValues);
  };

  function areAllFieldsFilled(values: any, skipFields: string[] = []): boolean {
    if (typeof values === "object" && values !== null) {
      if (Array.isArray(values)) {
        return values.every((item) => areAllFieldsFilled(item, skipFields));
      } else {
        return Object.entries(values).every(
          ([key, value]) =>
            skipFields.includes(key) || areAllFieldsFilled(value, skipFields),
        );
      }
    }

    if (typeof values === "string") return values.trim() !== "";
    if (typeof values === "number") return values > 0;
    if (values instanceof Date) return !isNaN(values.getTime());

    return !!values;
  }

  function calculateFillPercentage(
    values: any,
    skipFields: string[] = [],
  ): { filled: number; total: number } {
    if (typeof values === "object" && values !== null) {
      if (Array.isArray(values)) {
        return values.reduce(
          (acc, item) => {
            const { filled, total } = calculateFillPercentage(item, skipFields);
            return { filled: acc.filled + filled, total: acc.total + total };
          },
          { filled: 0, total: 0 },
        );
      } else {
        return Object.entries(values).reduce(
          (acc, [key, value]) => {
            if (skipFields.includes(key)) return acc;
            const { filled, total } = calculateFillPercentage(
              value,
              skipFields,
            );
            return { filled: acc.filled + filled, total: acc.total + total };
          },
          { filled: 0, total: 0 },
        );
      }
    }

    const isFilled =
      (typeof values === "string" && values.trim() !== "") ||
      (typeof values === "number" && values > 0) ||
      (values instanceof Date && !isNaN(values.getTime())) ||
      !!values;

    return { filled: isFilled ? 1 : 0, total: 1 };
  }

  function getFillPercentage(values: any, skipFields: string[] = []): number {
    const { filled, total } = calculateFillPercentage(values, skipFields);
    return total > 0 ? (filled / total) * 100 : 100;
  }

  return (
    <InvoiceContext.Provider
      value={{
        formValues: getValues(),
        invoicePdf,
        invoicePdfLoading,
        savedInvoices,
        pdfUrl,
        onFormSubmit,
        newInvoice,
        generatePdf,
        removeFinalPdf,
        downloadPdf,
        printPdf,
        previewPdfInTab,
        saveInvoice,
        deleteInvoice,
        sendPdfToMail,
        exportInvoiceAs,
        areAllFieldsEmpty: areAllFieldsFilled(getValues(), skipFields),
        fillPercentage: getFillPercentage(getValues(), skipFields),
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};
