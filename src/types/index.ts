import { InvoiceSchema, ItemSchema } from "@/utils/schemas";
import { StaticImageData } from "next/image";
import { FieldPath, UseFormReturn } from "react-hook-form";
import z from "zod";

export type InvoiceType = z.infer<typeof InvoiceSchema>;
export type ItemType = z.infer<typeof ItemSchema>;
export type FormType = UseFormReturn<InvoiceType>;
export type NameType = FieldPath<InvoiceType>;
export type CurrencyType = {
  [currencyCode: string]: string;
};

export type CurrencyDetails = {
  currency: string;
  decimals: number;
  beforeDecimal: string | null;
  afterDecimal: string | null;
};

export type TemplateType = {
  value: string;
  label: StaticImageData;
};

export type SignatureColor = {
  name: string;
  label: string;
  color: string;
};

export type SignatureFont = {
  name: string;
  variable: string;
};

export enum SignatureTabs {
  DRAW = "draw",
  TYPE = "type",
  UPLOAD = "upload",
}

export type WizardStepType = {
  id: number;
  label: string;
  isValid?: boolean;
};

export enum ExportTypes {
  JSON = "JSON",
  CSV = "CSV",
  XML = "XML",
  XLSX = "XLSX",
}
