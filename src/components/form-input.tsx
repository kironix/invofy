import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { NameType } from "@/types";
import { FieldValues, useFormContext } from "react-hook-form";

interface FormInputProps {
  name: NameType;
  type?: HTMLInputElement["type"];
  label: string;
  placeholder: string;
}

export default function FormInput<T extends FieldValues>({
  name,
  type = "text",
  label,
  placeholder,
}: FormInputProps) {
  const { control } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="w-full">
          <FormLabel htmlFor={name}>{label}</FormLabel>
          <FormControl>
            <Input id={name} type={type} placeholder={placeholder} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
