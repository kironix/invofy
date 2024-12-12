import { cn } from "@/lib/utils";
import { InvoiceType } from "@/types";
import { formatNumberWithCommas, isDataUrl } from "@/utils/helpers";
import { templates } from "@/utils/variables";
import { format } from "date-fns";
import { CircleAlert } from "lucide-react";
import React from "react";
import InvoiceLayout from "./invoice-layout";

const skipFields = [
  "invoiceLogo",
  "taxDetails",
  "signature",
  "discountDetails",
  "shippingDetails",
  "additionalNotes",
  "totalAmountInWords",
];

function areAllFieldsFilled(values: any, skipFields: string[] = []): boolean {
  if (typeof values === "object" && values !== null) {
    if (Array.isArray(values)) {
      return values.every((item) => areAllFieldsFilled(item, skipFields));
    } else {
      return Object.entries(values).every(
        ([key, value]) =>
          skipFields.includes(key) || areAllFieldsFilled(value, skipFields),
      );
    }
  }

  if (typeof values === "string") return values.trim() !== "";
  if (typeof values === "number") return values > 0;
  if (values instanceof Date) return !isNaN(values.getTime());

  return !!values;
}

interface InvoiceTemplateProps {
  data: InvoiceType;
}

export default function InvoiceTemplate({ data }: InvoiceTemplateProps) {
  const { sender, receiver, details } = data;

  return areAllFieldsFilled(data, skipFields) ? (
    <InvoiceLayout data={data}>
      <div className="flex justify-between">
        <div>
          <h2
            className={cn(
              "text-2xl font-semibold text-gray-800 md:text-3xl",
              details.templateName === templates[0].value ? "hidden" : "",
            )}
          >
            # Invoice
          </h2>
          <span
            className={cn(
              "mt-1 block text-gray-500",
              details.templateName === templates[0].value ? "hidden" : "",
            )}
          >
            {details.invoiceNumber}
          </span>
          {details.invoiceLogo && (
            <img
              src={details.invoiceLogo}
              width={140}
              height={100}
              alt={`Logo of ${sender.name}`}
            />
          )}
          <h1 className="mt-2 text-lg font-semibold text-blue-600 md:text-xl">
            {sender.name}
          </h1>
        </div>
        <div className="text-right">
          <h2
            className={cn(
              "text-2xl font-semibold text-gray-800 md:text-3xl",
              details.templateName === templates[0].value ? "" : "hidden",
            )}
          >
            Invoice #
          </h2>
          <span
            className={cn(
              "mt-1 block text-gray-500",
              details.templateName === templates[0].value ? "" : "hidden",
            )}
          >
            {details.invoiceNumber}
          </span>
          <address className="mt-4 not-italic text-gray-800">
            {sender.address}
            <br />
            {sender.zipCode}, {sender.city}
            <br />
            {sender.country}
            <br />
          </address>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Bill to:</h3>
          <h3 className="text-lg font-semibold text-gray-800">
            {receiver.name}
          </h3>
          <address className="mt-2 not-italic text-gray-500">
            {receiver.address}, {receiver.zipCode}
            <br />
            {receiver.city}, {receiver.country}
            <br />
          </address>
        </div>
        <div className="space-y-2 sm:text-right">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2">
            <dl className="grid gap-x-3 sm:grid-cols-6">
              <dt className="col-span-3 font-semibold text-gray-800">
                Invoice date:
              </dt>
              <dd className="col-span-3 text-gray-500">
                {format(details.invoiceDate, "MMM dd, yyyy")}
              </dd>
            </dl>
            <dl className="grid gap-x-3 sm:grid-cols-6">
              <dt className="col-span-3 font-semibold text-gray-800">
                Due date:
              </dt>
              <dd className="col-span-3 text-gray-500">
                {format(details.dueDate, "MMM dd, yyyy")}
              </dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="space-y-1 rounded-lg border border-gray-200 p-1">
          <div className="hidden sm:grid sm:grid-cols-5">
            <div className="text-xs font-medium uppercase text-gray-500 sm:col-span-2">
              Item
            </div>
            <div className="text-left text-xs font-medium uppercase text-gray-500">
              Qty
            </div>
            <div className="text-left text-xs font-medium uppercase text-gray-500">
              Rate
            </div>
            <div className="text-right text-xs font-medium uppercase text-gray-500">
              Amount
            </div>
          </div>
          <div className="hidden border-b border-gray-200 sm:block"></div>
          <div className="grid grid-cols-3 gap-y-1 sm:grid-cols-5">
            {details.items.map((item, index) => (
              <React.Fragment key={index}>
                <div
                  className={cn(
                    "col-span-full border-b border-gray-300 sm:col-span-2",
                    index === details.items.length - 1 ? "border-b-0" : "",
                  )}
                >
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
                <div
                  className={cn(
                    "border-b border-gray-300",
                    index === details.items.length - 1 ? "border-b-0" : "",
                  )}
                >
                  <p className="text-gray-800">{item.quantity}</p>
                </div>
                <div
                  className={cn(
                    "border-b border-gray-300",
                    index === details.items.length - 1 ? "border-b-0" : "",
                  )}
                >
                  <p className="text-gray-800">
                    {item.unitPrice} {details.currency}
                  </p>
                </div>
                <div
                  className={cn(
                    "border-b border-gray-300",
                    index === details.items.length - 1 ? "border-b-0" : "",
                  )}
                >
                  <p className="text-gray-800 sm:text-right">
                    {item.total} {details.currency}
                  </p>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="border-b border-gray-200 sm:hidden"></div>
        </div>
      </div>

      <div className="mt-2 flex sm:justify-end">
        <div
          className={cn(
            "space-y-2 sm:text-right",
            details.templateName === templates[0].value
              ? ""
              : "w-full max-w-2xl",
          )}
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-2">
            <dl className="grid gap-x-3 sm:grid-cols-5">
              <dt className="col-span-3 font-semibold text-gray-800">
                Subtotal:
              </dt>
              <dd className="col-span-2 text-gray-500">
                {formatNumberWithCommas(Number(details.subTotal))}{" "}
                {details.currency}
              </dd>
            </dl>
            {details.discountDetails?.amount != undefined &&
              details.discountDetails?.amount > 0 && (
                <dl className="grid gap-x-3 sm:grid-cols-5">
                  <dt className="col-span-3 font-semibold text-gray-800">
                    Discount:
                  </dt>
                  <dd className="col-span-2 text-gray-500">
                    {details.discountDetails.amountType === "amount"
                      ? `- ${details.discountDetails.amount} ${details.currency}`
                      : `- ${details.discountDetails.amount}%`}
                  </dd>
                </dl>
              )}
            {details.taxDetails?.amount != undefined &&
              details.taxDetails?.amount > 0 && (
                <dl className="grid gap-x-3 sm:grid-cols-5">
                  <dt className="col-span-3 font-semibold text-gray-800">
                    Tax:
                  </dt>
                  <dd className="col-span-2 text-gray-500">
                    {details.taxDetails.amountType === "amount"
                      ? `+ ${details.taxDetails.amount} ${details.currency}`
                      : `+ ${details.taxDetails.amount}%`}
                  </dd>
                </dl>
              )}
            {details.shippingDetails?.cost != undefined &&
              details.shippingDetails?.cost > 0 && (
                <dl className="grid gap-x-3 sm:grid-cols-5">
                  <dt className="col-span-3 font-semibold text-gray-800">
                    Shipping:
                  </dt>
                  <dd className="col-span-2 text-gray-500">
                    {details.shippingDetails.costType === "amount"
                      ? `+ ${details.shippingDetails.cost} ${details.currency}`
                      : `+ ${details.shippingDetails.cost}%`}
                  </dd>
                </dl>
              )}
            <dl className="grid gap-x-3 sm:grid-cols-5">
              <dt className="col-span-3 font-semibold text-gray-800">Total:</dt>
              <dd className="col-span-2 text-gray-500">
                {formatNumberWithCommas(Number(details.totalAmount))}{" "}
                {details.currency}
              </dd>
            </dl>
            {details.totalAmountInWords && (
              <dl className="grid gap-x-3 sm:grid-cols-5">
                <dt className="col-span-3 font-semibold text-gray-800">
                  Total in words:
                </dt>
                <dd className="col-span-2 text-gray-500">
                  <em>
                    {details.totalAmountInWords} {details.currency}
                  </em>
                </dd>
              </dl>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="my-4">
          <div className="my-2">
            <p className="font-semibold text-blue-600">Additional notes:</p>
            <p className="font-regular text-gray-800">
              {details.additionalNotes}
            </p>
          </div>
          <div className="my-2">
            <p className="font-semibold text-blue-600">Payment terms:</p>
            <p className="font-regular text-gray-800">{details.paymentTerms}</p>
          </div>
          <div className="my-2">
            <span className="text-md font-semibold text-gray-800">
              Please send the payment to this address
              <p className="text-sm">
                Bank: {details.paymentInformation?.bankName}
              </p>
              <p className="text-sm">
                Account name: {details.paymentInformation?.accountName}
              </p>
              <p className="text-sm">
                Account no: {details.paymentInformation?.accountNumber}
              </p>
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-500">
          If you have any questions concerning this invoice, use the following
          contact information:
        </p>
        <div>
          <p className="block text-sm font-medium text-gray-800">
            {sender.email}
          </p>
          <p className="block text-sm font-medium text-gray-800">
            {sender.phone}
          </p>
        </div>
      </div>

      {/* Signature */}
      {details?.signature?.data && isDataUrl(details?.signature?.data) ? (
        <div className="mt-6">
          <p className="font-semibold text-gray-800">Signature:</p>
          <img
            src={details.signature.data}
            width={120}
            height={60}
            alt={`Signature of ${sender.name}`}
          />
        </div>
      ) : details.signature?.data ? (
        <div className="mt-6">
          <p className="text-gray-800">Signature:</p>
          <p
            style={{
              fontSize: 30,
              fontWeight: 400,
              fontFamily: `${details.signature.fontFamily}, cursive`,
              color: "black",
            }}
          >
            {details.signature.data}
          </p>
        </div>
      ) : null}
    </InvoiceLayout>
  ) : (
    <div className="flex min-h-[60rem] flex-col items-center justify-center gap-5 rounded-xl bg-muted p-4 sm:p-10">
      <CircleAlert size={100} className="text-destructive" />
      <h1 className="text-balance text-center font-semibold text-muted-foreground">
        Please fill in all the required fields to generate the invoice.
      </h1>
    </div>
  );
}
