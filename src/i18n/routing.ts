import { LOCALES } from "@/utils/locales";
import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: Object.values(LOCALES).map((locale) => locale.code),
  defaultLocale: Object.values(LOCALES)[0].code,
  pathnames: {
    "/": "/",
    "/pathnames": Object.fromEntries(
      Object.values(LOCALES).map((locale) => [
        locale.code,
        `/${locale.code}/pathnames`,
      ]),
    ),
  },
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];

export const { Link, getPathname, redirect, usePathname, useRouter } =
  createNavigation(routing);
