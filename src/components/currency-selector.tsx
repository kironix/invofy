"use client";

// RHF
import { FieldValues, Path, UseFormReturn } from "react-hook-form";

// ShadCn
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Hooks
import useCurrencies from "@/hooks/use-currencies";

// Types
import { CurrencyType } from "@/types";

interface CurrencySelectorProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
}

export default function CurrencySelector<T extends FieldValues>({
  form,
  name,
  label = "Currency",
  placeholder = "Select a currency",
}: CurrencySelectorProps<T>) {
  const { currencies, isLoading } = useCurrencies();

  return (
    <div>
      <FormField
        control={form.control}
        name={name}
        render={({ field }) => (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <Select
              {...field}
              defaultValue={field.value}
              onValueChange={field.onChange}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Currencies</SelectLabel>
                  {!isLoading &&
                    currencies.map((currency: CurrencyType, idx: number) => (
                      <SelectItem key={idx} value={currency.code}>
                        {currency.name} {`(${currency.code})`}
                      </SelectItem>
                    ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
