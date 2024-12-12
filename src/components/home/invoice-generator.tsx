"use client";

import { Form } from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { InvoiceType } from "@/types";
import { InvoiceSchema } from "@/utils/schemas";
import {
  ENV,
  FORM_DEFAULT_VALUES,
  FORM_FILL_VALUES,
  GENERATE_PDF_API,
} from "@/utils/variables";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo, useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import Editor from "./editor/editor";
import Preview from "./preview/preview";

export default function InvoiceGenerator() {
  const [invoicePdf, setInvoicePdf] = useState<Blob | null>(null);
  const [invoicePdfLoading, setInvoicePdfLoading] = useState(false);

  const form = useForm<InvoiceType>({
    resolver: zodResolver(InvoiceSchema),
    defaultValues:
      ENV === "development" ? FORM_FILL_VALUES : FORM_DEFAULT_VALUES,
  }) as UseFormReturn<InvoiceType>;

  const generatePdf = useCallback(async (data: InvoiceType) => {
    setInvoicePdfLoading(true);

    try {
      const response = await fetch(GENERATE_PDF_API, {
        method: "POST",
        body: JSON.stringify(data),
      });

      const result = await response.blob();
      setInvoicePdf(result);

      const pdfUrl = window.URL.createObjectURL(result);
      window.open(pdfUrl, "_blank");

      console.log({
        result,
        pdfUrl,
      });

      if (result.size > 0) {
        toast({
          variant: "default",
          title: "Your invoice has been generated!",
          description:
            "You can preview, download, or save it from the actions tab",
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setInvoicePdfLoading(false);
    }
  }, []);

  const onSubmit = async (values: InvoiceType) => {
    generatePdf(values);
  };

  const pdfUrl = useMemo(() => {
    if (!invoicePdf) {
      return null;
    }
    return window.URL.createObjectURL(invoicePdf);
  }, [invoicePdf]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-1 gap-5 py-10 lg:grid-cols-2"
      >
        <Editor form={form} />
        <Preview form={form} invoicePdfLoading={invoicePdfLoading} />
      </form>
    </Form>
  );
}
