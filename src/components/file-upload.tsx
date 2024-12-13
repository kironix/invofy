"use client";

import { cn } from "@/lib/utils";
import { ImagePlus, Trash } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { FieldValues, Path, PathValue, UseFormReturn } from "react-hook-form";
import BaseButton from "./base-button";

interface FileUploadProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label: string;
  placeholder: string;
}

export default function FileUpload<T extends FieldValues>({
  form,
  name,
  label,
  placeholder,
}: FileUploadProps<T>) {
  const [file, setFile] = useState<File | null>(null);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
    });
  };

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="text-sm font-medium leading-none">{label}</div>
      <label
        htmlFor={file ? "" : name}
        className={cn(
          "aspect-video w-full rounded-md border md:w-72",
          file ? "cursor-default" : "cursor-pointer",
        )}
      >
        <div className="flex h-full w-full items-center justify-center text-sm font-medium text-muted-foreground">
          {file ? (
            <Image
              src={URL.createObjectURL(file)}
              alt={file.name}
              width={200}
              height={200}
              className="h-full w-full rounded-md object-cover"
            />
          ) : (
            <p className="flex w-2/3 flex-col gap-2 overflow-hidden">
              <ImagePlus className="mx-auto size-6" />
              <span className="truncate text-center">{placeholder}</span>
            </p>
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          id={file ? "" : name}
          name={file ? "" : name}
          hidden
          onChange={async (e) => {
            const file = e.target.files?.[0];
            const base64 = file && (await fileToBase64(file));
            if (file) {
              setFile(file);
              form.setValue(name, base64 as PathValue<T, Path<T>>);
            }
          }}
        />
      </label>
      {file && (
        <BaseButton
          type="button"
          tooltipLabel="Remove file"
          variant="destructive"
          size="sm"
          onClick={() => {
            setFile(null);
            form.setValue(name, "" as PathValue<T, Path<T>>);
          }}
        >
          <Trash /> Remove
        </BaseButton>
      )}
    </div>
  );
}
