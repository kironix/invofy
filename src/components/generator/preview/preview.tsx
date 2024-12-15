"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { InvoiceType } from "@/types";
import { MoveLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import Actions from "./actions";
import InvoiceTemplate from "./invoice-template";
import PdfViewer from "./pdf-viewer";

export default function Preview() {
  const { invoicePdf, removeFinalPdf } = useInvoiceContext();

  const t = useTranslations("form.preview");
  const isMobile = useIsMobile();
  const { watch } = useFormContext<InvoiceType>();
  const values = watch();

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent
        className={cn(invoicePdf.size > 0 && !isMobile ? "" : "p-0")}
      >
        <div className="px-6">
          <Actions className="pb-12 pt-5" />
        </div>
        <div
          className={cn(
            "space-y-2 pb-6",
            invoicePdf.size > 0 && !isMobile ? "" : "px-6",
          )}
        >
          <p className="font-semibold leading-none tracking-tight">
            {invoicePdf.size > 0 ? t("finalTitle") : t("liveTitle")}
          </p>
          <p className="text-sm text-muted-foreground">
            {invoicePdf.size > 0 ? t("finalDescription") : t("liveDescription")}
          </p>
        </div>
        {invoicePdf.size > 0 && (
          <Button
            variant={"link"}
            size="sm"
            onClick={removeFinalPdf}
            className={cn(
              "mb-3 pl-0",
              invoicePdf.size > 0 && !isMobile ? "" : "p-6",
            )}
          >
            <MoveLeft className="h-5 w-5" />
            {t("backToLive")}
          </Button>
        )}
        <div
          className={cn(
            "mb-6 mt-1",
            invoicePdf.size > 0 ? "" : "mx-6 rounded-xl border",
          )}
        >
          {invoicePdf.size > 0 ? (
            isMobile ? (
              <div className="flex min-h-[25rem] flex-col items-center justify-center gap-4 text-balance text-center">
                <h2 className="font-bold">{t("warning.title")} 📱</h2>
                <p className="text-sm">{t("warning.description")} 📄</p>
              </div>
            ) : (
              <PdfViewer invoicePdf={invoicePdf} />
            )
          ) : (
            <InvoiceTemplate data={values} />
          )}
        </div>
      </CardContent>
      {invoicePdf.size > 0 && (
        <CardFooter>
          <div className="text-left">
            <p className="text-xs text-muted-foreground">* {t("info.one")}</p>
            <p className="text-xs text-muted-foreground">* {t("info.two")}</p>
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
