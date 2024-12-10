import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";

interface PaymentInfoProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function PaymentInfo({ form }: PaymentInfoProps) {
  const t = useTranslations("form.steps.paymentInfo");

  return (
    <FormFieldWrapper title={t("heading")} childrenClassName="md:grid-cols-2">
      <FormInput
        form={form}
        name="details.paymentInformation.bankName"
        label={t("bankName")}
        placeholder={t("bankName")}
      />
      <FormInput
        form={form}
        name="details.paymentInformation.accountName"
        label={t("accountName")}
        placeholder={t("accountName")}
      />
      <FormInput
        form={form}
        name="details.paymentInformation.accountNumber"
        type="number"
        label={t("accountNumber")}
        placeholder={t("accountNumber")}
      />
    </FormFieldWrapper>
  );
}
