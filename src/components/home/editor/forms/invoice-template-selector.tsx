import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { InvoiceType } from "@/types";
import { templates } from "@/utils/variables";
import { UseFormReturn } from "react-hook-form";

interface InvoiceTemplateSelectorProps {
  form: UseFormReturn<InvoiceType>;
}

export default function InvoiceTemplateSelector({
  form,
}: InvoiceTemplateSelectorProps) {
  return (
    <div className="space-y-2">
      <Label>Invoice Template</Label>
      <RadioGroup
        value={form.watch("details.templateName")}
        onValueChange={(value) => form.setValue("details.templateName", value)}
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
                {i === 0 && <Badge variant="secondary">Default</Badge>}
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
