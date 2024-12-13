"use client";

import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import BaseButton from "./base-button";

interface DatePickerFormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
}

export default function DatePickerFormField<T extends FieldValues>({
  form,
  name,
  label,
}: DatePickerFormFieldProps<T>) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          <FormLabel className="block pb-1">{label}</FormLabel>
          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <BaseButton
                  variant={"outline"}
                  tooltipLabel="Pick a date"
                  className={cn(
                    "flex w-full justify-start",
                    !field.value && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {field.value ? (
                    format(field.value, "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </BaseButton>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                captionLayout="dropdown-buttons"
                defaultMonth={field.value}
                selected={new Date(field.value)}
                onSelect={(date) => {
                  field.onChange(date?.toISOString());
                  setIsPopoverOpen(false);
                }}
                disabled={(date) => date < new Date("1900-01-01")}
                fromYear={1960}
                toYear={new Date().getFullYear() + 30}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
