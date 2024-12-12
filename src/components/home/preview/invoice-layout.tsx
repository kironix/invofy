import { ReactNode } from "react";

// Types
import { InvoiceType } from "@/types";

type InvoiceLayoutProps = {
  data: InvoiceType;
  children: ReactNode;
};

export default function InvoiceLayout({ data, children }: InvoiceLayoutProps) {
  const { details } = data;

  const fontHref = details.signature?.fontFamily
    ? `https://fonts.googleapis.com/css2?family=${details?.signature?.fontFamily}&display=swap`
    : "";

  const head = (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      ></link>
      {details.signature?.fontFamily && (
        <>
          <link href={fontHref} rel="stylesheet" />
        </>
      )}
    </>
  );

  return (
    <>
      {head}
      <section style={{ fontFamily: "Outfit, sans-serif" }}>
        <div className="flex min-h-[60rem] flex-col rounded-xl bg-white p-4 sm:p-10">
          {children}
        </div>
      </section>
    </>
  );
}
