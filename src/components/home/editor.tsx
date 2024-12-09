"use client";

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
import { tabs } from "@/utils/variables";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import FromTo from "./forms/from-to";
import InvoiceDetails from "./forms/invoice-details";
import LineItems from "./forms/line-items";
import PaymentInfo from "./forms/payment-info";
import Summary from "./forms/summary";

interface EditorProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function Editor({ form }: EditorProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);

  const handleTabChange = (tab: (typeof tabs)[number]) => {
    setActiveTab(tab);
  };

  const handleNextTab = () => {
    const currentIndex = tabs.indexOf(activeTab);
    const nextIndex = currentIndex + 1;
    if (nextIndex < tabs.length) {
      setActiveTab(tabs[nextIndex]);
    }
  };

  const handlePreviousTab = () => {
    const currentIndex = tabs.indexOf(activeTab);
    const previousIndex = currentIndex - 1;
    if (previousIndex >= 0) {
      setActiveTab(tabs[previousIndex]);
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Invoice</CardTitle>
        <CardDescription>Create a new invoice</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab, i) => (
            <Button
              key={tab.value}
              type="button"
              variant={activeTab.value === tab.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleTabChange(tab)}
            >
              {i + 1}. {tab.label}
            </Button>
          ))}
        </div>
        <div className="my-8">
          {activeTab.value === "fromTo" && <FromTo form={form} />}
          {activeTab.value === "invoiceDetails" && (
            <InvoiceDetails form={form} />
          )}
          {activeTab.value === "lineItems" && <LineItems form={form} />}
          {activeTab.value === "paymentInfo" && <PaymentInfo form={form} />}
          {activeTab.value === "summary" && <Summary form={form} />}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            onClick={handlePreviousTab}
            disabled={tabs.indexOf(activeTab) === 0}
          >
            <ChevronLeft /> Prev
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleNextTab}
            disabled={tabs.indexOf(activeTab) === tabs.length - 1}
          >
            Next <ChevronRight />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
