import CurrencySelector from "@/components/currency-selector";
import DatePickerFormField from "@/components/date-time-picker";
import FileUpload from "@/components/file-upload";
import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { useTranslations } from "next-intl";
import InvoiceTemplateSelector from "./invoice-template-selector";

export default function InvoiceDetails() {
  const t = useTranslations("form.steps.invoiceDetails");

  return (
    <FormFieldWrapper title={t("heading")}>
      <div className="space-y-2">
        <FileUpload
          name="details.invoiceLogo"
          label={t("invoiceLogo.label")}
          placeholder={t("invoiceLogo.placeholder")}
        />
      </div>
      <FormInput
        name="details.invoiceNumber"
        label={t("invoiceNumber")}
        placeholder={t("invoiceNumber")}
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <DatePickerFormField
          name="details.invoiceDate"
          label={t("issuedDate")}
        />
        <DatePickerFormField name="details.dueDate" label={t("dueDate")} />
      </div>
      <CurrencySelector
        label={t("currency.label")}
        placeholder={t("currency.placeholder")}
        name="details.currency"
      />
      <InvoiceTemplateSelector />
    </FormFieldWrapper>
  );
}
