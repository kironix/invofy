import LocaleSwitcher from "@/components/local-switcher/local-switcher";
import { ToggleTheme } from "@/components/toggle-theme";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("IndexPage");

  return (
    <div className="flex h-10 items-center justify-between lg:h-20">
      <h1 className="text-xl font-bold">{t("title")}</h1>
      <div className="flex space-x-2 lg:space-x-4">
        <ToggleTheme />
        <LocaleSwitcher />
      </div>
    </div>
  );
}
