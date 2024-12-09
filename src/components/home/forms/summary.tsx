import { InvoiceSchemaType } from "@/utils/schemas";
import { UseFormReturn } from "react-hook-form";

interface SummaryProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function Summary({ form }: SummaryProps) {
  return (
    <div>
      <h1>This is summary component</h1>
    </div>
  );
}
