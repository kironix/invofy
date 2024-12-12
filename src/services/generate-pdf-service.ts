import { InvoiceType } from "@/types";
import { getInvoiceTemplate } from "@/utils/helpers";
import { CHROMIUM_EXECUTABLE_PATH, ENV, TAILWIND_CDN } from "@/utils/variables";
import chromium from "@sparticuz/chromium";
import { NextRequest, NextResponse } from "next/server";
import puppeteer from "puppeteer";
import puppeteerCore from "puppeteer-core";

export async function generatePdfService(req: NextRequest) {
  const body: InvoiceType = await req.json();
  let browser;

  try {
    const ReactDOMServer = (await import("react-dom/server")).default;
    const InvoiceTemplate = await getInvoiceTemplate();

    if (!InvoiceTemplate) {
      return new NextResponse("Error loading Invoice template", {
        status: 500,
      });
    }

    // Render HTML from React component
    const htmlTemplate = ReactDOMServer.renderToStaticMarkup(
      InvoiceTemplate({ data: body }),
    );

    const puppeteerInstance = ENV === "production" ? puppeteerCore : puppeteer;

    browser = await puppeteerInstance.launch({
      args:
        ENV === "production"
          ? chromium.args
          : ["--no-sandbox", "--disable-setuid-sandbox"],
      defaultViewport: chromium.defaultViewport,
      executablePath:
        ENV === "production"
          ? await chromium.executablePath(CHROMIUM_EXECUTABLE_PATH)
          : undefined,
      ignoreHTTPSErrors: true,
    });

    const page = await browser.newPage();
    console.log("Browser launched and page opened");

    // Set HTML content
    await page.setContent(htmlTemplate, { waitUntil: "networkidle0" });
    console.log("HTML content set");

    // Add Tailwind CSS
    await page.addStyleTag({ url: TAILWIND_CDN });
    console.log("Tailwind CSS added");

    // Generate PDF
    const pdf = await page.pdf({
      format: "a4",
      printBackground: true,
    });
    console.log("PDF generated");

    await browser.close();
    console.log("Browser closed");

    // Return PDF as response
    return new NextResponse(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=invoice.pdf",
      },
    });
  } catch (error: any) {
    console.error("Error generating PDF:", error);

    return new NextResponse(`Error generating PDF: ${error.message}`, {
      status: 500,
    });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
