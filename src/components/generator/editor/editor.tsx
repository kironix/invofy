"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Wizard } from "react-use-wizard";
import FromTo from "./forms/from-to";
import InvoiceDetails from "./forms/invoice-details";
import LineItems from "./forms/line-items";
import PaymentInfo from "./forms/payment-info";
import Summary from "./forms/summary";
import WizardStep from "./wizard/wizard-step";

export default function Editor() {
  const t = useTranslations("form");
  const locale = useLocale();

  const tabs = [
    {
      label: t("wizard.fromAndTo"),
      value: "fromAndTo",
    },
    {
      label: t("wizard.invoiceDetails"),
      value: "invoiceDetails",
    },
    {
      label: t("wizard.lineItems"),
      value: "lineItems",
    },
    {
      label: t("wizard.paymentInfo"),
      value: "paymentInfo",
    },
    {
      label: t("wizard.summary"),
      value: "summary",
    },
  ];

  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);

  const handleNextTab = () => {
    if (
      tabs.findIndex((tab) => tab.value === activeTab.value) ===
      tabs.length - 1
    ) {
      return;
    }
    const currentIndex = tabs.findIndex((tab) => tab.value === activeTab.value);
    const nextIndex = currentIndex + 1;
    if (nextIndex < tabs.length) {
      setActiveTab(tabs[nextIndex]);
    }
  };

  const handlePreviousTab = () => {
    if (tabs.findIndex((tab) => tab.value === activeTab.value) === 0) {
      return;
    }
    const currentIndex = tabs.findIndex((tab) => tab.value === activeTab.value);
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
        <div className="space-y-8">
          <Wizard>
            <WizardStep>
              <FromTo />
            </WizardStep>
            <WizardStep>
              <InvoiceDetails />
            </WizardStep>
            <WizardStep>
              <LineItems />
            </WizardStep>
            <WizardStep>
              <PaymentInfo />
            </WizardStep>
            <WizardStep>
              <Summary />
            </WizardStep>
          </Wizard>
        </div>
      </CardContent>
    </Card>
  );
}
