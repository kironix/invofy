"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useInvoices } from "@/hooks/use-invoices";
import { formatNumberWithCommas } from "@/utils/helpers";
import { format } from "date-fns";
import React from "react";

type SavedInvoicesListProps = {
  setModalState: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function SavedInvoicesList({
  setModalState,
}: SavedInvoicesListProps) {
  const { savedInvoices, deleteInvoice, load, loadAndGeneratePdf } =
    useInvoices();

  return (
    <div className="flex max-h-72 flex-col gap-5">
      {savedInvoices?.length > 0 ? (
        savedInvoices?.map((invoice, idx) => (
          <Card key={idx} className="rounded-md border p-2">
            <CardContent className="flex flex-col justify-between gap-4 p-3 pt-3 md:flex-row">
              <div>
                <p className="font-semibold">
                  Invoice #{invoice.details.invoiceNumber}{" "}
                </p>
                <small className="text-gray-500">
                  Updated at:{" "}
                  {format(invoice?.details?.updatedAt ?? new Date(), "PPP")}
                </small>

                <div>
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
                  Load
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
                  Load & Generate
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteInvoice(idx)}
                  className="col-span-full md:col-span-1"
                >
                  Delete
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
