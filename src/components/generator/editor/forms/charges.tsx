"use client";

import ChargeInput from "@/components/charge-input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useChargesContext } from "@/contexts/charge-context";
import { InvoiceType } from "@/types";
import { formatNumberWithCommas } from "@/utils/helpers";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

export default function Charges() {
  const {
    formState: { errors },
  } = useFormContext<InvoiceType>();

  const t = useTranslations("form.steps.summary");

  const {
    discountSwitch,
    setDiscountSwitch,
    taxSwitch,
    setTaxSwitch,
    shippingSwitch,
    setShippingSwitch,
    discountType,
    setDiscountType,
    taxType,
    setTaxType,
    shippingType,
    setShippingType,
    totalInWordsSwitch,
    setTotalInWordsSwitch,
    currency,
    subTotal,
    totalAmount,
  } = useChargesContext();

  const switchAmountType = (type: string, setType: (type: string) => void) => {
    if (type == "amount") {
      setType("percentage");
    } else {
      setType("amount");
    }
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full justify-center gap-8 py-6">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <Label>{t("discount")}</Label>
          <Switch
            checked={discountSwitch}
            onCheckedChange={(value) => {
              setDiscountSwitch(value);
            }}
            className="rounded-md [&_span]:rounded"
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <Label>{t("tax")}</Label>
          <Switch
            checked={taxSwitch}
            onCheckedChange={(value) => {
              setTaxSwitch(value);
            }}
            className="rounded-md [&_span]:rounded"
          />
        </div>
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <Label>{t("shipping")}</Label>
          <Switch
            checked={shippingSwitch}
            onCheckedChange={(value) => {
              setShippingSwitch(value);
            }}
            className="rounded-md [&_span]:rounded"
          />
        </div>
      </div>
      <div className="flex flex-col justify-center gap-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium leading-none">{t("subTotal")}</p>
          <div>
            {formatNumberWithCommas(subTotal)} {currency}
          </div>
        </div>
        {discountSwitch && (
          <ChargeInput
            label={t("discount")}
            name="details.discountDetails.amount"
            switchAmountType={switchAmountType}
            type={discountType}
            setType={setDiscountType}
            currency={currency}
          />
        )}
        {taxSwitch && (
          <ChargeInput
            label={t("tax")}
            name="details.taxDetails.amount"
            switchAmountType={switchAmountType}
            type={taxType}
            setType={setTaxType}
            currency={currency}
          />
        )}
        {shippingSwitch && (
          <ChargeInput
            label={t("shipping")}
            name="details.shippingDetails.cost"
            switchAmountType={switchAmountType}
            type={shippingType}
            setType={setShippingType}
            currency={currency}
          />
        )}
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium leading-none">{t("totalAmount")}</p>
          <div>
            <p>
              {formatNumberWithCommas(totalAmount)} {currency}
            </p>
            <small className="text-sm font-medium text-destructive">
              {errors.details?.totalAmount?.message}
            </small>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium leading-none">
            {t("includeTotalInWords")}
          </p>{" "}
          <p className="text-sm font-medium leading-none">
            {totalInWordsSwitch ? t("yes") : t("no")}
          </p>
          <Switch
            checked={totalInWordsSwitch}
            onCheckedChange={(value) => {
              setTotalInWordsSwitch(value);
            }}
            className="rounded-md [&_span]:rounded"
          />
        </div>
      </div>
    </div>
  );
}
