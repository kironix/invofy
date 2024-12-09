import { CurrencyType } from "@/types";
import { useEffect, useState } from "react";

export default function useCurrencies() {
  const [currencies, setCurrencies] = useState<CurrencyType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        const result = await fetch("/data/currencies.json");
        const data = await result.json();

        const currencyOptions = Object.keys(data).map((currencyCode) => {
          const { currency } = data[currencyCode];
          return {
            code: currencyCode,
            name: currency,
          };
        });

        setCurrencies(currencyOptions);
      } catch (error) {
        console.error("Error loading currencies:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCurrencies();
  }, []);

  return { currencies, isLoading };
}
