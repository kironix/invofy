"use client";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { MoveRight, NotebookText } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("SiteInfo");

  return (
    <header className="sticky left-0 top-0 z-40 w-full border-b bg-background shadow-sm">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between px-4 lg:px-0">
        <Link href="/" className="flex items-center gap-2">
          <NotebookText className="size-6" />
          <span className="text-lg font-bold text-primary">{t("title")}</span>
        </Link>
        <div>
          <Link
            href="/generate"
            className={buttonVariants({ className: "gap-4" })}
          >
            {t("getStarted")} <MoveRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
