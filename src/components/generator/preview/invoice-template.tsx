"use client";

import { Progress } from "@/components/ui/progress";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { InvoiceType } from "@/types";
import { formatNumber } from "@/utils/variables";
import { CircleAlert } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import FinalInvoicePdf from "./final-invoice-pdf";

interface InvoiceTemplateProps {
  data: InvoiceType;
}

export default function InvoiceTemplate({ data }: InvoiceTemplateProps) {
  const { areAllFieldsEmpty, fillPercentage } = useInvoiceContext();
  const locale = useLocale();
  const t = useTranslations("form.warnings");

  return areAllFieldsEmpty ? (
    <FinalInvoicePdf data={data} />
  ) : (
    <div className="flex h-fit flex-col items-center justify-center gap-5 rounded-xl bg-muted p-4 sm:p-10 lg:h-[60rem]">
      <CircleAlert className="size-20 text-destructive md:size-32" />
      <h1 className="text-balance text-center font-semibold text-muted-foreground">
        {t("fillAllFields")}
      </h1>
      <div className="flex w-full flex-col items-center justify-center gap-4 pt-5">
        <Progress value={fillPercentage} className="w-[90%] md:w-[60%]" />
        <p className="text-center text-3xl">
          {formatNumber(Number(fillPercentage.toFixed(0)), locale)}%
        </p>
      </div>
    </div>
  );
}
