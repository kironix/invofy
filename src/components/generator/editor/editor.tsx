"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Wizard } from "react-use-wizard";
import FromTo from "./forms/from-to";
import InvoiceDetails from "./forms/invoice-details";
import LineItems from "./forms/line-items";
import PaymentInfo from "./forms/payment-info";
import Summary from "./forms/summary";
import WizardStep from "./wizard/wizard-step";

export default function Editor() {
  const t = useTranslations("form");

  const { control } = useFormContext();

  const invoiceNumber = useWatch({
    name: "details.invoiceNumber",
    control,
  });

  const invoiceNumberLabel = useMemo(() => {
    if (invoiceNumber) {
      return `#${invoiceNumber}`;
    } else {
      return t("newInvBadge");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoiceNumber]);

  return (
    <Card className="h-fit">
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>{t("title")}</CardTitle>
          <Badge variant="secondary">{invoiceNumberLabel}</Badge>
        </div>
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
