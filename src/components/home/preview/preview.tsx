import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InvoiceSchemaType } from "@/utils/schemas";
import { FileInput, FileOutput, FilePlus2, Upload } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import InvoiceTemplate from "./invoice-template";

interface PreviewProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function Preview({ form }: PreviewProps) {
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
      <CardFooter>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" type="button">
            <FileInput /> Load Invoice
          </Button>
          <Button variant="outline" type="button">
            <Upload /> Export Invoice
          </Button>
          <Button variant="outline" type="button">
            <FilePlus2 /> New Invoice
          </Button>
          <Button type="submit">
            <FileOutput /> Generate PDF
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
