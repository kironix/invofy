import INV_IMG01 from "@/assets/inv-01.jpg";
import INV_IMG02 from "@/assets/inv-02.jpg";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InvoiceType, TemplateType } from "@/types";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useFormContext } from "react-hook-form";

export default function InvoiceTemplateSelector() {
  const t = useTranslations("form.steps.invoiceDetails");
  const { watch, setValue } = useFormContext<InvoiceType>();

  const templates: TemplateType[] = [
    {
      value: "invoice01",
      label: INV_IMG01,
    },
    {
      value: "invoice02",
      label: INV_IMG02,
    },
  ];

  return (
    <div className="space-y-3">
      <Label>{t("invoiceTemplate.label")}</Label>
      <RadioGroup
        value={watch("details.templateName")}
        onValueChange={(value) => setValue("details.templateName", value)}
        defaultValue={templates[0].value}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {templates.map((template, i) => (
          <label
            key={template.value}
            className="relative flex cursor-pointer flex-col items-center gap-3 overflow-hidden rounded-2xl border border-input text-center shadow-sm shadow-black/5 outline-offset-2 transition-colors has-[[data-state=checked]]:border-ring has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring/70"
          >
            {watch("details.templateName") === template.value && (
              <div className="absolute bottom-2 right-2 rounded-full bg-primary p-2.5 lg:p-2">
                <Check className="size-3 text-primary-foreground" />
              </div>
            )}
            <RadioGroupItem
              value={template.value}
              id={template.value}
              aria-describedby={template.value}
              className="sr-only after:absolute after:inset-0"
            />
            <Image
              src={template.label.src}
              alt={template.value}
              width={300}
              height={150}
              placeholder="blur"
              blurDataURL={template.label.blurDataURL}
              className="size-full select-none object-cover"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
