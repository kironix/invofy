import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InvoiceType, TemplateType } from "@/types";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

export default function InvoiceTemplateSelector() {
  const t = useTranslations("form.steps.invoiceDetails");
  const { watch, setValue } = useFormContext<InvoiceType>();

  const templates: TemplateType[] = [
    {
      value: "invoice01",
      label: t("invoiceTemplate.templates.templateOne.label"),
      description: t("invoiceTemplate.templates.templateOne.description"),
    },
    {
      value: "invoice02",
      label: t("invoiceTemplate.templates.templateTwo.label"),
      description: t("invoiceTemplate.templates.templateTwo.description"),
    },
  ];

  return (
    <div className="space-y-2">
      <Label>{t("invoiceTemplate.label")}</Label>
      <RadioGroup
        value={watch("details.templateName")}
        onValueChange={(value) => setValue("details.templateName", value)}
        defaultValue={templates[0].value}
      >
        {templates.map((template, i) => (
          <div
            key={template.value}
            className="relative flex w-full items-start gap-2 rounded-lg border border-input p-4 shadow-sm shadow-black/5 has-[[data-state=checked]]:border-ring"
          >
            <RadioGroupItem
              value={template.value}
              id={template.value}
              aria-describedby={template.value}
              className="order-1 after:absolute after:inset-0"
            />
            <div className="grid grow gap-2">
              <Label
                htmlFor={template.value}
                className="flex items-center gap-2"
              >
                {template.label}
                {i === 0 && (
                  <Badge variant="secondary">
                    {t("invoiceTemplate.isDefault")}
                  </Badge>
                )}
              </Label>
              <p id={template.value} className="text-xs text-muted-foreground">
                {template.description}
              </p>
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
