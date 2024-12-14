"use client";

import { formatNumber } from "@/utils/variables";
import { useLocale, useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("SiteInfo");
  const locale = useLocale();

  return (
    <div className="relative w-full bg-foreground px-4 py-20 text-background md:px-0 lg:py-40">
      <div className="flex flex-col items-center justify-center gap-2 pb-10 text-center lg:pb-0">
        <h2 className="font-regular max-w-xl text-left text-3xl tracking-tighter md:text-5xl">
          {t("title")}
        </h2>
        <p className="max-w-lg text-lg leading-relaxed tracking-tight text-background/75">
          {t("description")}
        </p>
      </div>
      <div className="absolute bottom-5 left-0 right-0 space-y-1 text-center">
        <h3 className="text-xs font-semibold md:text-sm">
          {t("footer.description", {
            year: formatNumber(new Date().getFullYear(), locale),
          })}
        </h3>
        <p className="text-center text-[10px] font-semibold md:text-xs">
          {t.rich("footer.developer", {
            author: t("footer.author"),
            website: (chunks) => (
              <a
                href="https://toufiqhasankiron.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-500"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>
    </div>
  );
}
