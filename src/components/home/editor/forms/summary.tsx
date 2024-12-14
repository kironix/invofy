import BaseButton from "@/components/base-button";
import FormFieldWrapper from "@/components/form-field-wrapper";
import FormTextarea from "@/components/form-textarea";
import Signature from "@/components/signature/signature";
import { ChargesContextProvider } from "@/contexts/charge-context";
import SignatureContextProvider from "@/contexts/signature-context";
import { InvoiceType } from "@/types";
import { Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import Charges from "./charges";

export default function Summary() {
  const { watch, setValue } = useFormContext<InvoiceType>();
  const t = useTranslations("form.steps.summary");

  return (
    <FormFieldWrapper title={t("heading")}>
      <div className="space-y-2">
        <SignatureContextProvider>
          <Signature />
        </SignatureContextProvider>
        {watch("details.signature.data") && (
          <BaseButton
            type="button"
            tooltipLabel="Remove signature"
            variant="destructive"
            size="sm"
            onClick={() => {
              setValue("details.signature.data", "");
            }}
          >
            <Trash /> {t("remove")}
          </BaseButton>
        )}
      </div>
      <ChargesContextProvider>
        <Charges />
      </ChargesContextProvider>
      <FormTextarea
        name="details.additionalNotes"
        label={t("additionalNotes")}
        placeholder={t("additionalNotes")}
        className="max-h-48 min-h-36"
      />
      <FormTextarea
        name="details.paymentTerms"
        label={t("paymentTerms")}
        placeholder={t("paymentTerms")}
        className="max-h-48 min-h-36"
      />
    </FormFieldWrapper>
  );
}
