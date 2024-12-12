import BaseButton from "@/components/base-button";
import { InvoiceSchemaType } from "@/utils/schemas";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  Modifier,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { useFieldArray, UseFormReturn } from "react-hook-form";
import SingleItem from "./single-item";

interface LineItemsProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function LineItems({ form }: LineItemsProps) {
  const t = useTranslations("form");

  const ITEMS_NAME = "details.items";
  const { fields, append, remove, move } = useFieldArray({
    control: form.control,
    name: ITEMS_NAME,
  });

  const addNewField = () => {
    append({
      name: "",
      description: "",
      quantity: 0,
      unitPrice: 0,
      total: 0,
    });
  };

  const removeField = (index: number) => {
    remove(index);
  };

  const moveFieldUp = (index: number) => {
    if (index > 0) {
      move(index, index - 1);
    }
  };
  const moveFieldDown = (index: number) => {
    if (index < fields.length - 1) {
      move(index, index + 1);
    }
  };

  const sensors = useSensors(useSensor(MouseSensor), useSensor(TouchSensor));

  const restrictToYAxis: Modifier = ({ transform }) => {
    return {
      ...transform,
      x: 0,
    };
  };

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;

      if (active.id !== over?.id) {
        const oldIndex = fields.findIndex((item) => item.id === active.id);
        const newIndex = fields.findIndex((item) => item.id === over?.id);

        move(oldIndex, newIndex);
      }
    },
    [fields],
  );

  return (
    <section className="flex w-full flex-col gap-2">
      <h4 className="text-xl font-semibold">{t("steps.lineItems.heading")}:</h4>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToYAxis]}
      >
        <SortableContext items={fields} strategy={verticalListSortingStrategy}>
          {fields.map((field, index) => (
            <SingleItem
              key={field.id}
              form={form}
              name={ITEMS_NAME}
              index={index}
              fields={fields}
              field={field}
              moveFieldUp={moveFieldUp}
              moveFieldDown={moveFieldDown}
              removeField={removeField}
            />
          ))}
        </SortableContext>
      </DndContext>
      <BaseButton
        tooltipLabel="Add a new item to the list"
        onClick={addNewField}
      >
        <Plus />
        {t("steps.lineItems.addNewItem")}
      </BaseButton>
    </section>
  );
}
