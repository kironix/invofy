import { BASE_URL } from "@/utils/variables";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { Tailwind } from "@react-email/tailwind";

interface SendPdfEmailProps {
  invoiceNumber: string;
}

export default function SendPdfEmail({ invoiceNumber }: SendPdfEmailProps) {
  const logo = `${BASE_URL}/assets/logo.png`;

  return (
    <Html>
      <Head />
      <Preview>Your invoice #{invoiceNumber} is ready for download</Preview>
      <Tailwind>
        <Body className="bg-gray-100">
          <Container>
            <Section className="border-black-950 my-10 rounded-md bg-white px-10 py-4">
              <Img src={logo} alt="Invofy Logo" width={200} height={120} />
              <Heading className="leading-tight">
                Thanks for using Invofy!
              </Heading>

              <Text>
                We&lsquo;re pleased to inform you that your invoice{" "}
                <b>#{invoiceNumber}</b> is ready for download. Please find the
                attached PDF document.
              </Text>

              <Hr />

              <Text>
                Best Regards,
                <br />
                Invofy Team
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
