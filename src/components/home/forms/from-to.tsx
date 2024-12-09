import FormFieldWrapper from "@/components/form-field-wrapper";
import FormInput from "@/components/form-input";
import { InvoiceSchemaType } from "@/utils/schemas";
import { UseFormReturn } from "react-hook-form";

interface FromToProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function FromTo({ form }: FromToProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <FormFieldWrapper title="Bill From">
        <FormInput
          form={form}
          name="sender.name"
          label="Name"
          placeholder="Name"
        />
        <FormInput
          form={form}
          name="sender.address"
          label="Address"
          placeholder="Address"
        />
        <FormInput
          form={form}
          name="sender.zipCode"
          type="number"
          label="Zip"
          placeholder="Zip"
        />
        <FormInput
          form={form}
          name="sender.city"
          label="City"
          placeholder="City"
        />
        <FormInput
          form={form}
          name="sender.country"
          label="Country"
          placeholder="Country"
        />
        <FormInput
          form={form}
          name="sender.email"
          type="email"
          label="Email"
          placeholder="Email"
        />
        <FormInput
          form={form}
          name="sender.phone"
          type="tel"
          label="Phone"
          placeholder="Phone"
        />
      </FormFieldWrapper>
      <FormFieldWrapper title="Bill To">
        <FormInput
          form={form}
          name="receiver.name"
          label="Name"
          placeholder="Name"
        />
        <FormInput
          form={form}
          name="receiver.address"
          label="Address"
          placeholder="Address"
        />
        <FormInput
          form={form}
          name="receiver.zipCode"
          type="number"
          label="Zip"
          placeholder="Zip"
        />
        <FormInput
          form={form}
          name="receiver.city"
          label="City"
          placeholder="City"
        />
        <FormInput
          form={form}
          name="receiver.country"
          label="Country"
          placeholder="Country"
        />
        <FormInput
          form={form}
          name="receiver.email"
          type="email"
          label="Email"
          placeholder="Email"
        />
        <FormInput
          form={form}
          name="receiver.phone"
          type="tel"
          label="Phone"
          placeholder="Phone"
        />
      </FormFieldWrapper>
    </div>
  );
}
