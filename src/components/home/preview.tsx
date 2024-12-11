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
        <div className="flex flex-col gap-5 rounded-md border border-sky-500 p-3">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <h2 className="font-bold">Bill From:</h2>
              <div className="grid gap-4 pt-5">
                <div>
                  <p className="font-bold">{watch.sender.name}</p>
                  <p>{watch.sender.address}</p>
                  <p>
                    {watch.sender.zipCode} {watch.sender.city}
                  </p>
                  <p>{watch.sender.country}</p>
                  <p>{watch.sender.email}</p>
                  <p>{watch.sender.phone}</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-bold">Bill To:</h2>
              <div className="grid gap-4 pt-5">
                <div>
                  <p className="font-bold">{watch.sender.name}</p>
                  <p>{watch.sender.address}</p>
                  <p>
                    {watch.sender.zipCode} {watch.sender.city}
                  </p>
                  <p>{watch.sender.country}</p>
                  <p>{watch.sender.email}</p>
                  <p>{watch.sender.phone}</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-bold">Invoice Details:</h2>
            <div className="grid gap-4 pt-5">
              <div>
                <p>
                  <span className="font-bold">Invoice Number:</span>{" "}
                  {watch.details.invoiceNumber}
                </p>
                <p>
                  <span className="font-bold">Invoice Date:</span>{" "}
                  {watch.details.invoiceDate}
                </p>
                <p>
                  <span className="font-bold">Due Date:</span>{" "}
                  {watch.details.dueDate}
                </p>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-center">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Button variant="outline" type="button">
              <FileInput /> Load Invoice
            </Button>
            <Button variant="outline" type="button">
              <Upload /> Export Invoice
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" type="button">
              <FilePlus2 /> New Invoice
            </Button>
            <Button type="submit">
              <FileOutput /> Generate PDF
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
