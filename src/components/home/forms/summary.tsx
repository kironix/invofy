import FormFieldWrapper from "@/components/form-field-wrapper";
import Signature from "@/components/signature/signature";
import SignatureContextProvider from "@/contexts/signature-context";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";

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
    </FormFieldWrapper>
  );
}
