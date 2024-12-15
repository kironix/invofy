"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { InvoiceType } from "@/types";
import { formatNumberWithCommas } from "@/utils/helpers";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import React from "react";
import { useFormContext } from "react-hook-form";

type SavedInvoicesListProps = {
  setModalState: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function SavedInvoicesList({
  setModalState,
}: SavedInvoicesListProps) {
  const t = useTranslations("form.preview.loadInvoice");

  const { savedInvoices, onFormSubmit, deleteInvoice } = useInvoiceContext();
  const { reset } = useFormContext<InvoiceType>();

  const updateFields = (selected: any) => {
    selected.details.dueDate = new Date(selected.details.dueDate);
    selected.details.invoiceDate = new Date(selected.details.invoiceDate);
    selected.details.invoiceLogo = "";
    selected.details.signature = {
      data: "",
    };
  };

  const transformDates = (selected: InvoiceType) => {
    selected.details.dueDate = new Date(selected.details.dueDate).toISOString();
    selected.details.invoiceDate = new Date(
      selected.details.invoiceDate,
    ).toISOString();
  };

  const load = (selectedInvoice: InvoiceType) => {
    if (selectedInvoice) {
      updateFields(selectedInvoice);
      reset(selectedInvoice);
      transformDates(selectedInvoice);
      setModalState(false);
    }
  };

  const loadAndGeneratePdf = (selectedInvoice: InvoiceType) => {
    load(selectedInvoice);
    onFormSubmit(selectedInvoice);
  };

  return (
    <div className="flex max-h-72 flex-col gap-5 overflow-y-auto">
      {savedInvoices?.length > 0 ? (
        savedInvoices?.map((invoice, idx) => (
          <Card key={idx} className="rounded-xl border p-2">
            <CardContent className="flex flex-col justify-between gap-4 p-3 pt-3 md:flex-row">
              <div>
                <p className="font-semibold">
                  Invoice #{invoice.details.invoiceNumber}{" "}
                </p>
                <small className="text-muted-foreground">
                  Updated at:{" "}
                  {format(invoice?.details?.updatedAt ?? new Date(), "PPP")}
                </small>
                <div className="pt-5">
                  <p>Sender: {invoice.sender.name}</p>
                  <p>Receiver: {invoice.receiver.name}</p>
                  <p>
                    Total:{" "}
                    <span className="font-semibold">
                      {formatNumberWithCommas(
                        Number(invoice.details.totalAmount),
                      )}{" "}
                      {invoice.details.currency}
                    </span>
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    load(invoice);
                    setModalState(false);
                  }}
                >
                  {t("actions.load")}
                </Button>
                <Button
                  type="button"
                  variant="rainbow"
                  size="sm"
                  onClick={() => {
                    loadAndGeneratePdf(invoice);
                    setModalState(false);
                  }}
                >
                  {t("actions.loadAndGenerate")}
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteInvoice(idx)}
                  className="col-span-full md:col-span-1"
                >
                  {t("actions.remove")}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <div>
          <p>No saved invoices</p>
        </div>
      )}
    </div>
  );
}
