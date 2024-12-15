"use client";

import DialogHelper from "@/components/dialog-helper";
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
    <DialogHelper
      trigger={children}
      title={t("title")}
      description={t.rich("description", {
        count: formatNumber(savedInvoices?.length, locale),
      })}
      open={open}
      setOpen={setOpen}
    >
      <SavedInvoicesList setModalState={setOpen} />
    </DialogHelper>
  );
}
