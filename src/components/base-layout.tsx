import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { JetBrains_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] });

type Props = {
  children: React.ReactNode;
  locale: string;
};

export default async function BaseLayout({
  children,
  locale,
}: Readonly<Props>) {
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={cn("antialiased", jetBrainsMono.className)}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="dark">
            <main>{children}</main>
            <Toaster />
            <NextTopLoader />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
