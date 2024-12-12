import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InvoiceType } from "@/types";
import { ENV } from "@/utils/variables";
import { FileInput, FileOutput, FilePlus2, Upload } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import InvoiceTemplate from "./invoice-template";

interface PreviewProps {
  form: UseFormReturn<InvoiceType>;
  invoicePdfLoading: boolean;
}

export default function Preview({ form, invoicePdfLoading }: PreviewProps) {
  const watch = form.watch();

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Preview</CardTitle>
        <CardDescription>
          This is how your invoice will look like
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="my-1 rounded-xl border">
          <InvoiceTemplate data={watch} />
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" type="button">
            <FileInput /> Load Invoice
          </Button>
          <Button variant="outline" type="button">
            <Upload /> Export Invoice
          </Button>
          {ENV === "production" && (
            <Button variant="outline" type="reset" onClick={() => form.reset()}>
              <FilePlus2 /> New Invoice
            </Button>
          )}
          <Button type="submit" isLoading={invoicePdfLoading}>
            <FileOutput /> Generate PDF
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
