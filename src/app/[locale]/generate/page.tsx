import ConfigSetting from "@/components/config-setting";
import InvoiceGenerator from "@/components/generator/invoice-generator";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function Page() {
  const t = useTranslations("SiteInfo");

  return (
    <div className="relative py-10">
      <div className="space-y-2">
        <Link
          href="/"
          className="mx-auto flex w-fit items-center justify-center text-3xl font-bold tracking-tighter md:text-5xl"
        >
          {t("title")}
        </Link>
        <p className="text-balance text-center text-sm leading-relaxed tracking-tight text-muted-foreground lg:text-pretty lg:text-lg">
          {t("heading")}
        </p>
      </div>
      <div className="mx-auto w-full max-w-7xl p-4 lg:p-0">
        <InvoiceGenerator />
      </div>
      <ConfigSetting />
    </div>
  );
}
