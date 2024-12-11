"use client";

import BaseButton from "@/components/base-button";
import FormInput from "@/components/form-input";
import FormTextarea from "@/components/form-textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ItemType, NameType } from "@/types";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronDown, ChevronUp, GripVertical, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import {
  FieldArrayWithId,
  Path,
  UseFormReturn,
  useWatch,
} from "react-hook-form";

type SingleItemProps = {
  form: UseFormReturn<InvoiceSchemaType>;
  name: Path<InvoiceSchemaType>;
  index: number;
  fields: ItemType[];
  field: FieldArrayWithId<ItemType>;
  moveFieldUp: (index: number) => void;
  moveFieldDown: (index: number) => void;
  removeField: (index: number) => void;
};

export default function SingleItem({
  form,
  name,
  index,
  fields,
  field,
  moveFieldUp,
  moveFieldDown,
  removeField,
}: SingleItemProps) {
  const t = useTranslations("form");

  const itemName = useWatch({
    name: `${name}[${index}].name` as Path<InvoiceSchemaType>,
    control: form.control,
  });

  const rate = useWatch({
    name: `${name}[${index}].unitPrice` as Path<InvoiceSchemaType>,
    control: form.control,
  });

  const quantity = useWatch({
    name: `${name}[${index}].quantity` as Path<InvoiceSchemaType>,
    control: form.control,
  });

  const total = useWatch({
    name: `${name}[${index}].total` as Path<InvoiceSchemaType>,
    control: form.control,
  });

  const currency = useWatch({
    name: `details.currency`,
    control: form.control,
  });

  useEffect(() => {
    if (rate != undefined && quantity != undefined) {
      const calculatedTotal = (Number(rate) * Number(quantity))?.toFixed(2);
      form.setValue(
        `${name}[${index}].total` as Path<InvoiceSchemaType>,
        calculatedTotal,
      );
    }
  }, [rate, quantity]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const boxDragClasses = isDragging
    ? "border bg-muted border-sky-600 z-10"
    : "border";

  const gripDragClasses = isDragging
    ? "opacity-0 group-hover:opacity-100 transition-opacity cursor-grabbing"
    : "cursor-grab";

  return (
    <div
      style={style}
      {...attributes}
      className={`${boxDragClasses} group my-2 flex cursor-default flex-col gap-y-5 rounded-xl p-3`}
    >
      <div className="flex flex-wrap justify-between">
        {itemName != "" ? (
          <p className="font-medium">
            #{index + 1} - {itemName as NameType}
          </p>
        ) : (
          <p className="font-medium">#{index + 1} - Empty name</p>
        )}
        <div className="flex gap-2">
          <div
            className={`${gripDragClasses} flex items-center justify-center`}
            ref={setNodeRef}
            {...listeners}
          >
            <GripVertical className="duration-300 hover:text-sky-600" />
          </div>
          <BaseButton
            size="sm"
            tooltipLabel="Move the item up"
            onClick={() => moveFieldUp(index)}
            disabled={index === 0}
          >
            <ChevronUp />
          </BaseButton>
          <BaseButton
            size="sm"
            tooltipLabel="Move the item down"
            onClick={() => moveFieldDown(index)}
            disabled={index === fields.length - 1}
          >
            <ChevronDown />
          </BaseButton>
        </div>
      </div>
      <div
        className="flex flex-wrap justify-between gap-x-2 gap-y-5"
        key={index}
      >
        <FormInput
          form={form}
          name={`${name}[${index}].name` as Path<InvoiceSchemaType>}
          label={t("steps.lineItems.name")}
          placeholder="Item name"
        />

        <FormInput
          form={form}
          name={`${name}[${index}].quantity` as Path<InvoiceSchemaType>}
          type="number"
          label={t("steps.lineItems.quantity")}
          placeholder={t("steps.lineItems.quantity")}
        />

        <FormInput
          form={form}
          name={`${name}[${index}].unitPrice` as Path<InvoiceSchemaType>}
          type="number"
          label={t("steps.lineItems.rate")}
          placeholder={t("steps.lineItems.rate")}
        />

        <div className="flex flex-col gap-2">
          <div>
            <Label>{t("steps.lineItems.total")}</Label>
          </div>
          <Input
            value={`${total} ${currency}`}
            readOnly
            placeholder="Item total"
            className="border-none bg-transparent text-lg font-medium"
            size={10}
          />
        </div>
      </div>
      <FormTextarea
        form={form}
        name={`${name}[${index}].description` as Path<InvoiceSchemaType>}
        label={t("steps.lineItems.description")}
        placeholder="Item description"
        className="max-h-48 min-h-36"
      />
      <div>
        {fields.length > 1 && (
          <BaseButton variant="destructive" onClick={() => removeField(index)}>
            <Trash2 />
            {t("steps.lineItems.removeItem")}
          </BaseButton>
        )}
      </div>
    </div>
  );
}
