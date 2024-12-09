import { cn } from "@/lib/utils";

interface FormFieldWrapperProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  childrenClassName?: string;
}

export default function FormFieldWrapper({
  title,
  children,
  className,
  childrenClassName,
}: FormFieldWrapperProps) {
  return (
    <div className={cn(className)}>
      <h2 className="font-bold">{title}:</h2>
      <div className={cn("grid gap-4 pt-5", childrenClassName)}>{children}</div>
    </div>
  );
}
