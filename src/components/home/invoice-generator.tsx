"use client";

import { Form } from "@/components/ui/form";
import { InvoiceType } from "@/types";
import { InvoiceSchema } from "@/utils/schemas";
import { ENV, FORM_DEFAULT_VALUES, FORM_FILL_VALUES } from "@/utils/variables";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, UseFormReturn } from "react-hook-form";
import Editor from "./editor/editor";
import Preview from "./preview/preview";

export default function InvoiceGenerator() {
  const form = useForm<InvoiceType>({
    resolver: zodResolver(InvoiceSchema),
    defaultValues:
      ENV === "development" ? FORM_FILL_VALUES : FORM_DEFAULT_VALUES,
  }) as UseFormReturn<InvoiceType>;

  console.log(form.formState.errors);

  const onSubmit = async (values: InvoiceType) => {
    console.log(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-5 py-10 lg:grid-cols-2"
      >
        <Editor form={form} />
        <Preview form={form} />
      </form>
    </Form>
  );
}
