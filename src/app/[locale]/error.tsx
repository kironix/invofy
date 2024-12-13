"use client";

import BaseButton from "@/components/base-button";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

type Props = {
  error: Error;
  reset(): void;
};

export default function Error({ error, reset }: Props) {
  const t = useTranslations("Error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      {t.rich("description", {
        p: (chunks) => <p className="text-balance text-center">{chunks}</p>,
        retry: (chunks) => (
          <BaseButton variant="rainbow" onClick={reset} type="button">
            {chunks}
          </BaseButton>
        ),
      })}
    </div>
  );
}
