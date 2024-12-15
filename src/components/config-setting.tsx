"use client";

import DialogHelper from "@/components/dialog-helper";
import LocaleSwitcher from "@/components/local-switcher/local-switcher";
import { ToggleTheme } from "@/components/toggle-theme";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Cog } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ConfigSetting() {
  const t = useTranslations("ConfigSetting");

  return (
    <DialogHelper
      trigger={
        <Button size="icon" className="fixed -right-1 top-40 z-30 rounded-full">
          <Cog className="animate-spin" />
        </Button>
      }
      title={t("title")}
      description={t("description")}
      className="max-w-lg"
    >
      <div className="space-y-4 pt-3">
        <LocaleSwitcher />
        <div className="space-y-2">
          <Label>{t("themeSwitcher.label")}</Label>
          <ToggleTheme />
        </div>
      </div>
    </DialogHelper>
  );
}
