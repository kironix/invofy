"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useInvoices } from "@/hooks/use-invoices";
import { useState } from "react";
import SavedInvoicesList from "./saved-invoices-list";

type InvoiceLoaderModalType = {
  children: React.ReactNode;
};

export default function InvoiceLoaderModal({
  children,
}: InvoiceLoaderModalType) {
  const [open, setOpen] = useState(false);

  const { savedInvoices } = useInvoices();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Saved Invoices</DialogTitle>
          <DialogDescription>
            You have {savedInvoices?.length} saved invoices
          </DialogDescription>
        </DialogHeader>
        <SavedInvoicesList setModalState={setOpen} />
      </DialogContent>
    </Dialog>
  );
}
