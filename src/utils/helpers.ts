import { CurrencyDetails } from "@/types";
import { NextResponse } from "next/server";
import numberToWords from "number-to-words";
import currenciesDetails from "../../public/data/currencies.json";

const formatNumberWithCommas = (number: number): string => {
  return number.toLocaleString("en-US", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const fetchCurrencyDetails = (currency: string): CurrencyDetails | null => {
  const data = currenciesDetails as Record<string, CurrencyDetails>;
  const currencyDetails = data[currency];
  return currencyDetails || null;
};

const formatPriceToString = (price: number, currency: string): string => {
  let decimals: number;
  let beforeDecimal: string | null = null;
  let afterDecimal: string | null = null;

  const currencyDetails = fetchCurrencyDetails(currency);
  if (currencyDetails) {
    decimals = currencyDetails.decimals;
    beforeDecimal = currencyDetails.beforeDecimal;
    afterDecimal = currencyDetails.afterDecimal;
  } else {
    const priceString = price.toString();
    const decimalIndex = priceString.indexOf(".");
    decimals = decimalIndex !== -1 ? priceString.split(".")[1].length : 0;
  }

  const roundedPrice = parseFloat(price.toFixed(decimals));

  const integerPart = Math.floor(roundedPrice);

  const fractionalMultiplier = Math.pow(10, decimals);
  const fractionalPart = Math.round(
    (roundedPrice - integerPart) * fractionalMultiplier,
  );

  const integerPartInWords = numberToWords
    .toWords(integerPart)
    .replace(/^\w/, (c) => c.toUpperCase());

  const fractionalPartInWords =
    fractionalPart > 0 ? numberToWords.toWords(fractionalPart) : null;

  if (integerPart === 0 && fractionalPart === 0) {
    return "Zero";
  }

  let result = integerPartInWords;
  if (beforeDecimal !== null) {
    result += ` ${beforeDecimal}`;
  }

  if (fractionalPartInWords) {
    if (afterDecimal !== null) {
      result += ` and ${fractionalPartInWords} ${afterDecimal}`;
    } else {
      result += ` point ${fractionalPartInWords}`;
    }
  }
  return result;
};

const flattenObject = <T>(
  obj: Record<string, T>,
  parentKey: string = "",
): Record<string, T> => {
  const result: Record<string, T> = {};

  for (const key in obj) {
    if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
      const flattened = flattenObject(
        obj[key] as Record<string, T>,
        parentKey + key + "_",
      );
      for (const subKey in flattened) {
        result[parentKey + subKey] = flattened[subKey];
      }
    } else {
      result[parentKey + key] = obj[key];
    }
  }

  return result;
};

const isValidEmail = (email: string): boolean => {
  if (typeof email !== "string") return false;

  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailRegex.test(email);
};

const isDataUrl = (str: string): boolean => str.startsWith("data:");

const getInvoiceTemplate = async () => {
  try {
    const component = await import(
      `@/components/generator/preview/final-invoice-pdf`
    );
    return component.default;
  } catch (err) {
    console.error(`Error importing template: ${err}`);
    return null;
  }
};

const fileToBuffer = async (file: File): Promise<Buffer> => {
  const arrayBuffer = await new NextResponse(file).arrayBuffer();
  const pdfBuffer = Buffer.from(arrayBuffer);
  return pdfBuffer;
};

export {
  fileToBuffer,
  flattenObject,
  formatNumberWithCommas,
  formatPriceToString,
  getInvoiceTemplate,
  isDataUrl,
  isValidEmail,
};
