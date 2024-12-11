import FormFieldWrapper from "@/components/form-field-wrapper";
import FormTextarea from "@/components/form-textarea";
import Signature from "@/components/signature/signature";
import { ChargesContextProvider } from "@/contexts/charge-context";
import SignatureContextProvider from "@/contexts/signature-context";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";
import Charges from "./charges";

interface SummaryProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function Summary({ form }: SummaryProps) {
  const t = useTranslations("form.steps.summary");

  return (
    <FormFieldWrapper title={t("heading")}>
      <SignatureContextProvider>
        <Signature form={form} />
      </SignatureContextProvider>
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
