"use client";

import { Form } from "@/components/ui/form";
import { useInvoiceContext } from "@/contexts/invoice-context";
import { InvoiceType } from "@/types";
import { useFormContext } from "react-hook-form";
import Editor from "./editor/editor";
import Preview from "./preview/preview";

export default function InvoiceGenerator() {
  const { handleSubmit } = useFormContext<InvoiceType>();
  const { onFormSubmit } = useInvoiceContext();

  return (
    <Form {...useFormContext<InvoiceType>()}>
      <form
        onSubmit={handleSubmit(onFormSubmit, (err) => {
          console.log(err);
        })}
        className="grid grid-cols-1 gap-5 py-10 lg:grid-cols-2"
      >
        <Editor />
        <Preview />
      </form>
    </Form>
  );
}
