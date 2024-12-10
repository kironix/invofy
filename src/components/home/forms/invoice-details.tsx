import CurrencySelector from "@/components/currency-selector";
import { DateTimePicker } from "@/components/date-picker";
import FileUpload from "@/components/file-upload";
import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { Label } from "@/components/ui/label";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";

interface InvoiceDetailsProps {
  form: UseFormReturn<InvoiceSchemaType>;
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
        <div className="space-y-2">
          <Label>{t("issuedDate")}</Label>
          <DateTimePicker
            granularity="day"
            displayFormat={{ hour24: "MMMM dd, yyyy" }}
            value={new Date(form.getValues("details.invoiceDate"))}
            onChange={(date) => {
              if (date) {
                form.setValue("details.invoiceDate", date.toISOString());
              }
            }}
          />
        </div>
        <div className="space-y-2">
          <Label>{t("dueDate")}</Label>
          <DateTimePicker
            granularity="day"
            displayFormat={{ hour24: "MMMM dd, yyyy" }}
            value={new Date(form.getValues("details.dueDate"))}
            onChange={(date) => {
              if (date) {
                form.setValue("details.dueDate", date.toISOString());
              }
            }}
          />
        </div>
      </div>
      <CurrencySelector
        label={t("currency.label")}
        placeholder={t("currency.placeholder")}
        form={form}
        name="details.currency"
      />
    </FormFieldWrapper>
  );
}
