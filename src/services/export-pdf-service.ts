"use server";

import { ExportTypes } from "@/types";
import { flattenObject } from "@/utils/helpers";
import { AsyncParser } from "@json2csv/node";
import { NextRequest } from "next/server";
import * as XLSX from "xlsx";
import { Builder } from "xml2js";

export async function exportInvoiceService(req: NextRequest) {
  const body = await req.json();
  const format = req.nextUrl.searchParams.get("format");

  if (!format || !Object.values(ExportTypes).includes(format as ExportTypes)) {
    return new Response("Invalid export format", {
      status: 400,
    });
  }

  try {
    switch (format) {
      case ExportTypes.JSON: {
        const jsonData = JSON.stringify(body);
        return new Response(jsonData, {
          headers: {
            "Content-Type": "application/json",
            "Content-Disposition": "attachment; filename=invoice.json",
          },
        });
      }

      case ExportTypes.CSV: {
        const parser = new AsyncParser();
        const csv = await parser.parse(body).promise();
        return new Response(csv, {
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": "attachment; filename=invoice.csv",
          },
        });
      }

      case ExportTypes.XML: {
        const builder = new Builder();
        const xml = builder.buildObject(body);
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Content-Disposition": "attachment; filename=invoice.xml",
          },
        });
      }

      case ExportTypes.XLSX: {
        const flattenedData = flattenObject(body);
        const worksheet = XLSX.utils.json_to_sheet([flattenedData]);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "invoice-worksheet");
        const buffer = XLSX.write(workbook, {
          bookType: "xlsx",
          type: "buffer",
        });

        return new Response(buffer, {
          headers: {
            "Content-Type":
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": "attachment; filename=invoice.xlsx",
          },
        });
      }

      default:
        return new Response("Unsupported format", {
          status: 400,
        });
    }
  } catch (error: any) {
    console.error("Export Error:", error);
    return new Response("Failed to export invoice", {
      status: 500,
    });
  }
}
