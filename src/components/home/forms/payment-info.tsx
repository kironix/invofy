import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { InvoiceSchemaType } from "@/utils/schemas";
import { UseFormReturn } from "react-hook-form";

interface PaymentInfoProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function PaymentInfo({ form }: PaymentInfoProps) {
  return (
    <FormFieldWrapper
      title="Payment Information"
      childrenClassName="md:grid-cols-2"
    >
      <FormInput
        form={form}
        name="details.paymentInformation.bankName"
        label="Bank Name"
        placeholder="Bank Name"
      />
      <FormInput
        form={form}
        name="details.paymentInformation.accountName"
        label="Account Name"
        placeholder="Account Name"
      />
      <FormInput
        form={form}
        name="details.paymentInformation.accountNumber"
        type="number"
        label="Account Number"
        placeholder="Account Number"
      />
    </FormFieldWrapper>
  );
}
