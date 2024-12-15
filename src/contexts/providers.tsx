"use client";

import { ChargesContextProvider } from "@/contexts/charge-context";
import { InvoiceContextProvider } from "@/contexts/invoice-context";
import { ThemeProvider } from "@/contexts/theme-provider";
import { TranslationProvider } from "@/contexts/translation-context";
import { InvoiceType } from "@/types";
import { InvoiceSchema } from "@/utils/schemas";
import { ENV, FORM_DEFAULT_VALUES, FORM_FILL_VALUES } from "@/utils/variables";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SignatureContextProvider from "./signature-context";

type ProvidersProps = {
  children: React.ReactNode;
};

const Providers = ({ children }: ProvidersProps) => {
  const form = useForm<InvoiceType>({
    resolver: zodResolver(InvoiceSchema),
    defaultValues:
      ENV === "development" ? FORM_FILL_VALUES : FORM_DEFAULT_VALUES,
  });

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <TranslationProvider>
        <FormProvider {...form}>
          <InvoiceContextProvider>
            <ChargesContextProvider>
              <SignatureContextProvider>{children}</SignatureContextProvider>
            </ChargesContextProvider>
          </InvoiceContextProvider>
        </FormProvider>
      </TranslationProvider>
    </ThemeProvider>
  );
};

export default Providers;
