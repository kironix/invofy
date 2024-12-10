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
import { InvoiceSchemaType } from "@/utils/schemas";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import FromTo from "./forms/from-to";
import InvoiceDetails from "./forms/invoice-details";
import LineItems from "./forms/line-items";
import PaymentInfo from "./forms/payment-info";
import Summary from "./forms/summary";

interface EditorProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function Editor({ form }: EditorProps) {
  const t = useTranslations("form");

  const tabs = [
    {
      step: t("wizard.fromAndTo.step"),
      label: t("wizard.fromAndTo.name"),
      value: "fromAndTo",
    },
    {
      step: t("wizard.invoiceDetails.step"),
      label: t("wizard.invoiceDetails.name"),
      value: "invoiceDetails",
    },
    {
      step: t("wizard.lineItems.step"),
      label: t("wizard.lineItems.name"),
      value: "lineItems",
    },
    {
      step: t("wizard.paymentInfo.step"),
      label: t("wizard.paymentInfo.name"),
      value: "paymentInfo",
    },
    {
      step: t("wizard.summary.step"),
      label: t("wizard.summary.name"),
      value: "summary",
    },
  ];

  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);

  const handleTabChange = (tab: (typeof tabs)[number]) => {
    setActiveTab(tab);
  };

  const handleNextTab = () => {
    const currentIndex = tabs.indexOf(activeTab);
    const nextIndex = currentIndex + 1;
    if (nextIndex < tabs.length) {
      setActiveTab(tabs[nextIndex]);
    }
  };

  const handlePreviousTab = () => {
    const currentIndex = tabs.indexOf(activeTab);
    const previousIndex = currentIndex - 1;
    if (previousIndex >= 0) {
      setActiveTab(tabs[previousIndex]);
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              type="button"
              variant={activeTab.value === tab.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleTabChange(tab)}
            >
              {tab.step}. {tab.label}
            </Button>
          ))}
        </div>
        <div className="my-8">
          {activeTab.value === "fromAndTo" && <FromTo form={form} />}
          {activeTab.value === "invoiceDetails" && (
            <InvoiceDetails form={form} />
          )}
          {activeTab.value === "lineItems" && <LineItems form={form} />}
          {activeTab.value === "paymentInfo" && <PaymentInfo form={form} />}
          {activeTab.value === "summary" && <Summary form={form} />}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handlePreviousTab}
            disabled={tabs.indexOf(activeTab) === 0}
          >
            <ChevronLeft /> {t("wizard.prev")}
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleNextTab}
            disabled={tabs.indexOf(activeTab) === tabs.length - 1}
          >
            {t("wizard.next")} <ChevronRight />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
