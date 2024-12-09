import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { FileOutput } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("IndexPage");

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="text-balance">{t("description")}</p>
      <Link
        href="/generate"
        className={buttonVariants({
          variant: "rainbow",
          className: "mt-4",
        })}
      >
        <FileOutput /> {t("generateInvoice")}
      </Link>
    </div>
  );
}
