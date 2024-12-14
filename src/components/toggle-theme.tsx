"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

enum Theme {
  Light = "light",
  Dark = "dark",
}

interface ToggleThemeProps {
  className?: string;
}

export function ToggleTheme({ className }: ToggleThemeProps) {
  const t = useTranslations("ConfigSetting.themeSwitcher");

  const { theme, setTheme } = useTheme();

  return (
    <Select defaultValue={theme} onValueChange={setTheme}>
      <SelectTrigger className={cn(className)}>
        <SelectValue placeholder={t("label")} />
      </SelectTrigger>
      <SelectContent>
        {Object.values(Theme).map((cur) => (
          <SelectItem key={cur} value={cur}>
            {t("theme", { theme: cur })}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
