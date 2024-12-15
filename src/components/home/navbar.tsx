"use client";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Navbar() {
  const t = useTranslations("SiteInfo");

  return (
    <header className="sticky left-0 top-0 z-40 w-full border-b bg-background shadow-sm">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between px-4 lg:px-0">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="Invofy Logo"
            width={40}
            height={40}
            className="size-10"
          />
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
