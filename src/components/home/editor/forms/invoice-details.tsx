import CurrencySelector from "@/components/currency-selector";
import DatePickerFormField from "@/components/date-time-picker";
import FileUpload from "@/components/file-upload";
import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { InvoiceType } from "@/types";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";
import InvoiceTemplateSelector from "./invoice-template-selector";

interface InvoiceDetailsProps {
  form: UseFormReturn<InvoiceType>;
}

export default function InvoiceDetails({ form }: InvoiceDetailsProps) {
  const t = useTranslations("form.steps.invoiceDetails");

  return (
    <FormFieldWrapper title={t("heading")}>
      <div className="space-y-2">
        <FileUpload
          form={form}
          name="details.invoiceLogo"
          label={t("invoiceLogo.label")}
          placeholder={t("invoiceLogo.placeholder")}
        />
      </div>
      <FormInput
        form={form}
        name="details.invoiceNumber"
        label={t("invoiceNumber")}
        placeholder={t("invoiceNumber")}
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <DatePickerFormField
          form={form}
          name="details.invoiceDate"
          label={t("issuedDate")}
        />
        <DatePickerFormField
          form={form}
          name="details.dueDate"
          label={t("dueDate")}
        />
      </div>
      <CurrencySelector
        label={t("currency.label")}
        placeholder={t("currency.placeholder")}
        form={form}
        name="details.currency"
      />
      <InvoiceTemplateSelector form={form} />
    </FormFieldWrapper>
  );
}
