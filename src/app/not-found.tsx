import NotFound from "@/components/not-found";
import { routing } from "@/i18n/routing";

export default function GlobalNotFound() {
  return (
    <html lang={routing.defaultLocale}>
      <body>
        <NotFound />
      </body>
    </html>
  );
}
