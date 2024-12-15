import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { useTranslations } from "next-intl";

export default function FromTo() {
  const t = useTranslations("form.steps.fromAndTo");

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <FormFieldWrapper title={t("billFrom")}>
        <FormInput
          name="sender.name"
          label={t("name")}
          placeholder={t("name")}
        />
        <FormInput
          name="sender.address"
          label={t("address")}
          placeholder={t("address")}
        />
        <FormInput
          name="sender.zipCode"
          type="number"
          label={t("zipCode")}
          placeholder={t("zipCode")}
        />
        <FormInput
          name="sender.city"
          label={t("city")}
          placeholder={t("city")}
        />
        <FormInput
          name="sender.country"
          label={t("country")}
          placeholder={t("country")}
        />
        <FormInput
          name="sender.email"
          type="email"
          label={t("email")}
          placeholder={t("email")}
        />
        <FormInput
          name="sender.phone"
          type="tel"
          label={t("phone")}
          placeholder={t("phone")}
        />
      </FormFieldWrapper>
      <FormFieldWrapper title={t("billTo")}>
        <FormInput
          name="receiver.name"
          label={t("name")}
          placeholder={t("name")}
        />
        <FormInput
          name="receiver.address"
          label={t("address")}
          placeholder={t("address")}
        />
        <FormInput
          name="receiver.zipCode"
          type="number"
          label={t("zipCode")}
          placeholder={t("zipCode")}
        />
        <FormInput
          name="receiver.city"
          label={t("city")}
          placeholder={t("city")}
        />
        <FormInput
          name="receiver.country"
          label={t("country")}
          placeholder={t("country")}
        />
        <FormInput
          name="receiver.email"
          type="email"
          label={t("email")}
          placeholder={t("email")}
        />
        <FormInput
          name="receiver.phone"
          type="tel"
          label={t("phone")}
          placeholder={t("phone")}
        />
      </FormFieldWrapper>
    </div>
  );
}
