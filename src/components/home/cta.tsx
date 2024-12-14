import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";

export default function CTA() {
  const t = useTranslations("SiteInfo.cta");

  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-4 py-14 text-center">
          <div>
            <Badge>{t("badge")}</Badge>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-regular max-w-xl text-3xl tracking-tighter md:text-5xl">
              {t("title")}
            </h3>
            <p className="max-w-xl text-lg leading-relaxed tracking-tight text-muted-foreground">
              {t("description")}
            </p>
          </div>
          <div className="flex flex-row gap-4">
            <Link
              href="/generate"
              className={buttonVariants({ size: "lg", className: "gap-4" })}
            >
              {t("button")} <MoveRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
