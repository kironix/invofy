import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { useTranslations } from "next-intl";

export default function PaymentInfo() {
  const t = useTranslations("form.steps.paymentInfo");

  return (
    <FormFieldWrapper title={t("heading")} childrenClassName="md:grid-cols-2">
      <FormInput
        name="details.paymentInformation.bankName"
        label={t("bankName")}
        placeholder={t("bankName")}
      />
      <FormInput
        name="details.paymentInformation.accountName"
        label={t("accountName")}
        placeholder={t("accountName")}
      />
      <FormInput
        name="details.paymentInformation.accountNumber"
        type="number"
        label={t("accountNumber")}
        placeholder={t("accountNumber")}
      />
    </FormFieldWrapper>
  );
}
