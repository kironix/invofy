import { Toaster } from "@/components/ui/toaster";
import Providers from "@/contexts/providers";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import NextTopLoader from "nextjs-toploader";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] });

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  const locales = routing.locales.map((locale) => ({ locale }));
  return locales;
}

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      template: `%s | ${t("title")}`,
      absolute: t("title"),
    },
    description: t("description"),
    keywords: t("keywords"),
    authors: [{ name: t("author") }],
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<Props>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  setRequestLocale(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={cn("antialiased", jetBrainsMono.className)}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <main>{children}</main>
            <Toaster />
            <NextTopLoader />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
