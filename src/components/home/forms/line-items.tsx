import { InvoiceSchemaType } from "@/utils/schemas";
import { UseFormReturn } from "react-hook-form";

interface LineItemsProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function LineItems({ form }: LineItemsProps) {
  return (
    <div>
      <h1>This is line-items component</h1>
    </div>
  );
}
