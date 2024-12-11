import LocaleSwitcher from "@/components/local-switcher/local-switcher";
import { ToggleTheme } from "@/components/toggle-theme";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Navbar() {
  const t = useTranslations("IndexPage");

  return (
    <div className="sticky top-0 z-10 w-full border-b bg-background lg:py-5">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between p-4 lg:p-0">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/favicon.ico"
            width={25}
            height={25}
            alt="logo"
            className="dark:invert"
          />
          <h1 className="text-xl font-bold">{t("title")}</h1>
        </Link>
        <div className="flex space-x-2 lg:space-x-4">
          <ToggleTheme />
          <LocaleSwitcher />
        </div>
      </div>
    </div>
  );
}
