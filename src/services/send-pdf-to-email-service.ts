import SendPdfEmail from "@/components/send-pdf-email";
import { fileToBuffer } from "@/utils/helpers";
import { NODEMAILER_EMAIL, NODEMAILER_PW } from "@/utils/variables";
import { render } from "@react-email/render";
import { NextRequest } from "next/server";
import nodemailer, { SendMailOptions } from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.zoho.com",
  port: 465,
  secure: true,
  auth: {
    user: NODEMAILER_EMAIL,
    pass: NODEMAILER_PW,
  },
});

export async function sendPdfToEmailService(
  req: NextRequest,
): Promise<boolean> {
  const fd = await req.formData();

  const emails = fd.get("emails") as string;
  const emailArray = JSON.parse(emails);
  const invoicePdf = fd.get("invoicePdf") as File;
  const invoiceNumber = fd.get("invoiceNumber") as string;

  const emailHTML = await render(SendPdfEmail({ invoiceNumber }));
  const invoiceBuffer = await fileToBuffer(invoicePdf);

  try {
    const mailOptions: SendMailOptions = {
      from: NODEMAILER_EMAIL,
      to: emailArray,
      subject: `Invoice Ready: #${invoiceNumber}`,
      html: emailHTML,
      attachments: [
        {
          filename: `invoice-${invoiceNumber}.pdf`,
          content: invoiceBuffer,
        },
      ],
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Error sending email", error);
    return false;
  }
}
