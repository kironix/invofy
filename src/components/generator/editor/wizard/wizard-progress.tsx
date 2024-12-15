"use client";

import { Button } from "@/components/ui/button";
import { useTranslationContext } from "@/contexts/translation-context";
import { InvoiceType, WizardStepType } from "@/types";
import { formatNumber } from "@/utils/variables";
import { useLocale } from "next-intl";
import { useFormContext } from "react-hook-form";
import { WizardValues } from "react-use-wizard";

interface WizardProgressProps {
  wizard: WizardValues;
}

export default function WizardProgress({ wizard }: WizardProgressProps) {
  const { activeStep } = wizard;

  const {
    formState: { errors },
  } = useFormContext<InvoiceType>();

  const { _t } = useTranslationContext();
  const locale = useLocale();

  const step1Valid = !errors.sender && !errors.receiver;
  const step2Valid =
    !errors.details?.invoiceNumber &&
    !errors.details?.dueDate &&
    !errors.details?.invoiceDate &&
    !errors.details?.currency;

  const step3Valid = !errors.details?.items;
  const step4Valid = !errors.details?.paymentInformation;
  const step5Valid =
    !errors.details?.paymentTerms &&
    !errors.details?.subTotal &&
    !errors.details?.totalAmount &&
    !errors.details?.discountDetails?.amount &&
    !errors.details?.taxDetails?.amount &&
    !errors.details?.shippingDetails?.cost;

  const returnButtonVariant = (step: WizardStepType) => {
    if (!step.isValid) {
      return "destructive";
    }
    if (step.id === activeStep) {
      return "default";
    } else {
      return "outline";
    }
  };

  const steps: WizardStepType[] = [
    {
      id: 0,
      label: _t("form.wizard.fromAndTo"),
      isValid: step1Valid,
    },
    {
      id: 1,
      label: _t("form.wizard.invoiceDetails"),
      isValid: step2Valid,
    },
    {
      id: 2,
      label: _t("form.wizard.lineItems"),
      isValid: step3Valid,
    },
    {
      id: 3,
      label: _t("form.wizard.paymentInfo"),
      isValid: step4Valid,
    },
    {
      id: 4,
      label: _t("form.wizard.summary"),
      isValid: step5Valid,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {steps.map((step) => (
        <Button
          key={step.id}
          size="sm"
          variant={returnButtonVariant(step)}
          onClick={() => {
            wizard.goToStep(step.id);
          }}
        >
          {formatNumber(step.id + 1, locale)}. {step.label}
        </Button>
      ))}
    </div>
  );
}
