import BaseButton from "@/components/base-button";
import FormFieldWrapper from "@/components/form-field-wrapper";
import FormTextarea from "@/components/form-textarea";
import Signature from "@/components/signature/signature";
import { ChargesContextProvider } from "@/contexts/charge-context";
import SignatureContextProvider from "@/contexts/signature-context";
import { InvoiceType } from "@/types";
import { Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";
import Charges from "./charges";

interface SummaryProps {
  form: UseFormReturn<InvoiceType>;
}

export default function Summary({ form }: SummaryProps) {
  const t = useTranslations("form.steps.summary");

  return (
    <FormFieldWrapper title={t("heading")}>
      <div className="space-y-2">
        <SignatureContextProvider>
          <Signature form={form} />
        </SignatureContextProvider>
        {form.watch("details.signature.data") && (
          <BaseButton
            type="button"
            tooltipLabel="Remove signature"
            variant="destructive"
            size="sm"
            onClick={() => {
              form.setValue("details.signature.data", "");
            }}
          >
            <Trash /> Remove
          </BaseButton>
        )}
      </div>
      <ChargesContextProvider>
        <Charges form={form} />
      </ChargesContextProvider>
      <FormTextarea
        form={form}
        name="details.additionalNotes"
        label={t("additionalNotes")}
        placeholder={t("additionalNotes")}
        className="max-h-48 min-h-36"
      />
      <FormTextarea
        form={form}
        name="details.paymentTerms"
        label={t("paymentTerms")}
        placeholder={t("paymentTerms")}
        className="max-h-48 min-h-36"
      />
    </FormFieldWrapper>
  );
}
