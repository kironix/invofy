import { InvoiceType } from "@/types";
import { ReactNode } from "react";

interface InvoiceLayoutProps {
  data: InvoiceType;
  children: ReactNode;
}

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
      />
      {details.signature?.fontFamily ? (
        <>
          <link href={fontHref} rel="stylesheet" />
        </>
      ) : null}
    </>
  );

  return (
    <>
      {head}
      <div style={{ fontFamily: "Outfit, sans-serif" }}>
        <div className="flex min-h-[60rem] flex-col rounded-xl bg-white p-4 sm:p-10">
          {children}
        </div>
      </div>
    </>
  );
}
