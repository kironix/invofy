import { InvoiceType } from "@/types";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "./use-toast";

export const useInvoices = () => {
  const { reset } = useForm<InvoiceType>();

  const [savedInvoices, setSavedInvoices] = useState<InvoiceType[]>(
    JSON.parse(localStorage.getItem("savedInvoices") || "[]"),
  );

  const saveInvoice = (values: InvoiceType) => {
    if (values) {
      const savedInvoicesJSON = localStorage.getItem("savedInvoices");
      const savedInvoices = savedInvoicesJSON
        ? JSON.parse(savedInvoicesJSON)
        : [];

      const existingInvoiceIndex = savedInvoices.findIndex(
        (invoice: InvoiceType) => {
          return invoice.details.invoiceNumber === values.details.invoiceNumber;
        },
      );

      if (existingInvoiceIndex !== -1) {
        savedInvoices[existingInvoiceIndex] = values;
        toast({
          title: "Invoice Updated",
          description: `Invoice #${values.details.invoiceNumber} has been updated successfully`,
        });
      } else {
        savedInvoices.push(values);
        toast({
          title: "Invoice Saved",
          description: `Invoice #${values.details.invoiceNumber} has been saved successfully`,
        });
      }
      localStorage.setItem("savedInvoices", JSON.stringify(savedInvoices));
      setSavedInvoices(savedInvoices);
    }
  };

  const deleteInvoice = (index: number) => {
    if (index >= 0 && index < savedInvoices.length) {
      const updatedInvoices = [...savedInvoices];
      updatedInvoices.splice(index, 1);
      const updatedInvoicesJSON = JSON.stringify(updatedInvoices);
      localStorage.setItem("savedInvoices", updatedInvoicesJSON);
      setSavedInvoices(updatedInvoices);
    }
  };

  const updateFields = (selected: any) => {
    selected.details.invoiceLogo = "";
    selected.details.signature = {
      data: "",
    };
  };

  const load = (selectedInvoice: InvoiceType) => {
    if (selectedInvoice) {
      updateFields(selectedInvoice);
      reset(selectedInvoice);
    }
  };

  const loadAndGeneratePdf = (selectedInvoice: InvoiceType) => {
    load(selectedInvoice);
    console.log(selectedInvoice);
  };

  return {
    saveInvoice,
    savedInvoices,
    setSavedInvoices,
    deleteInvoice,
    load,
    loadAndGeneratePdf,
  };
};
