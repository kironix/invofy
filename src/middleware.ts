import createMiddleware from "next-intl/middleware";

import { DEFAULT_LOCALE, LOCALES } from "@/utils/locales";

export default createMiddleware({
  locales: LOCALES.map((locale) => locale.code),
  defaultLocale: DEFAULT_LOCALE,
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
