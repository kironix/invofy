"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Cog } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import LocaleSwitcher from "./local-switcher/local-switcher";
import { ToggleTheme } from "./toggle-theme";
import { Label } from "./ui/label";

export default function ConfigSetting() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger className="fixed -right-1 top-40 z-30 focus:bg-transparent focus-visible:outline-none focus-visible:ring-0">
        <Button size="icon" className="rounded-full">
          <Cog className="animate-spin" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-2 w-[22rem] rounded-xl sm:w-96">
        <ConfigSettingCard />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ConfigSettingCard() {
  const t = useTranslations("ConfigSetting");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <LocaleSwitcher />
        <div className="space-y-2">
          <Label>{t("themeSwitcher.label")}</Label>
          <ToggleTheme />
        </div>
      </CardContent>
    </Card>
  );
}
