import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";

interface FromToProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function FromTo({ form }: FromToProps) {
  const t = useTranslations("form.steps.fromAndTo");

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <FormFieldWrapper title={t("billFrom")}>
        <FormInput
          form={form}
          name="sender.name"
          label={t("name")}
          placeholder={t("name")}
        />
        <FormInput
          form={form}
          name="sender.address"
          label={t("address")}
          placeholder={t("address")}
        />
        <FormInput
          form={form}
          name="sender.zipCode"
          type="number"
          label={t("zipCode")}
          placeholder={t("zipCode")}
        />
        <FormInput
          form={form}
          name="sender.city"
          label={t("city")}
          placeholder={t("city")}
        />
        <FormInput
          form={form}
          name="sender.country"
          label={t("country")}
          placeholder={t("country")}
        />
        <FormInput
          form={form}
          name="sender.email"
          type="email"
          label={t("email")}
          placeholder={t("email")}
        />
        <FormInput
          form={form}
          name="sender.phone"
          type="tel"
          label={t("phone")}
          placeholder={t("phone")}
        />
      </FormFieldWrapper>
      <FormFieldWrapper title={t("billTo")}>
        <FormInput
          form={form}
          name="receiver.name"
          label={t("name")}
          placeholder={t("name")}
        />
        <FormInput
          form={form}
          name="receiver.address"
          label={t("address")}
          placeholder={t("address")}
        />
        <FormInput
          form={form}
          name="receiver.zipCode"
          type="number"
          label={t("zipCode")}
          placeholder={t("zipCode")}
        />
        <FormInput
          form={form}
          name="receiver.city"
          label={t("city")}
          placeholder={t("city")}
        />
        <FormInput
          form={form}
          name="receiver.country"
          label={t("country")}
          placeholder={t("country")}
        />
        <FormInput
          form={form}
          name="receiver.email"
          type="email"
          label={t("email")}
          placeholder={t("email")}
        />
        <FormInput
          form={form}
          name="receiver.phone"
          type="tel"
          label={t("phone")}
          placeholder={t("phone")}
        />
      </FormFieldWrapper>
    </div>
  );
}
