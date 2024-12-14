"use client";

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
import useCurrencies from "@/hooks/use-currencies";
import { CurrencyType, NameType } from "@/types";
import { useFormContext } from "react-hook-form";

interface CurrencySelectorProps {
  name: NameType;
  label: string;
  placeholder: string;
}

export default function CurrencySelector({
  name,
  label,
  placeholder,
}: CurrencySelectorProps) {
  const { control } = useFormContext();
  const { currencies, isLoading } = useCurrencies();

  return (
    <div>
      <FormField
        control={control}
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
