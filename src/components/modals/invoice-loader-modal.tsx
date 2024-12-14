"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { formatNumber } from "@/utils/variables";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import SavedInvoicesList from "./saved-invoices-list";

type InvoiceLoaderModalType = {
  children: React.ReactNode;
};

export default function InvoiceLoaderModal({
  children,
}: InvoiceLoaderModalType) {
  const t = useTranslations("form.preview.loadInvoice");
  const locale = useLocale();

  const [open, setOpen] = useState(false);

  const { savedInvoices } = useInvoiceContext();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>
            {t.rich("description", {
              count: formatNumber(savedInvoices?.length, locale),
            })}
          </DialogDescription>
        </DialogHeader>
        <SavedInvoicesList setModalState={setOpen} />
      </DialogContent>
    </Dialog>
  );
}
