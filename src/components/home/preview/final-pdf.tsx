import { AspectRatio } from "@/components/ui/aspect-ratio";

interface FinalPdfProps {
  pdfUrl: string | null;
}

export default function FinalPdf({ pdfUrl }: FinalPdfProps) {
  return (
    <>
      <AspectRatio ratio={1 / 1.4}>
        <iframe
          className="h-full w-full rounded-xl border-0"
          src={`${pdfUrl}#toolbar=0`}
        />
      </AspectRatio>
    </>
  );
}
