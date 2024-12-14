import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { NameType } from "@/types";
import { useFormContext } from "react-hook-form";

interface FormInputProps {
  name: NameType;
  type?: HTMLTextAreaElement["type"];
  label: string;
  placeholder: string;
  className?: string;
}

export default function FormTextarea({
  name,
  type = "text",
  label,
  placeholder,
  className,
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
            <Textarea
              id={name}
              typeof={type}
              className={className}
              placeholder={placeholder}
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
