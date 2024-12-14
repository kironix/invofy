import BaseButton from "@/components/base-button";
import { useSignatureContext } from "@/contexts/signature-context";
import { cn } from "@/lib/utils";
import { Check, ImagePlus, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

type UploadSignatureProps = {
  handleSaveSignature: () => void;
};

export default function UploadSignature({
  handleSaveSignature,
}: UploadSignatureProps) {
  const t = useTranslations("form.steps");

  const {
    uploadSignatureRef,
    uploadSignatureImg,
    handleUploadSignatureChange,
    handleRemoveUploadedSignature,
  } = useSignatureContext();

  return (
    <div className="w-full">
      <div className="flex w-full gap-2">
        <label
          htmlFor={uploadSignatureImg ? "" : "signature-img"}
          className={cn(
            "h-60 w-full rounded-md border md:aspect-video",
            uploadSignatureImg ? "cursor-default" : "cursor-pointer",
          )}
        >
          <div className="flex h-full w-full items-center justify-center text-sm font-medium text-muted-foreground">
            {uploadSignatureImg ? (
              <Image
                src={uploadSignatureImg}
                alt="Signature Image"
                width={200}
                height={200}
                className="h-full w-full rounded-md object-cover"
              />
            ) : (
              <p className="flex h-36 flex-col items-center justify-center gap-2 overflow-hidden">
                <ImagePlus className="mx-auto size-6" />
                <span className="truncate text-center">
                  {t("invoiceDetails.invoiceLogo.placeholder")}
                </span>
              </p>
            )}
          </div>
          <input
            ref={uploadSignatureRef}
            type="file"
            accept="image/*"
            id="signature-img"
            hidden
            onChange={handleUploadSignatureChange}
          />
        </label>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        {uploadSignatureImg && (
          <BaseButton
            size="sm"
            tooltipLabel="Remove signature image"
            variant="destructive"
            onClick={handleRemoveUploadedSignature}
          >
            <Trash />
          </BaseButton>
        )}
        <BaseButton
          size="sm"
          tooltipLabel={t("summary.signature.done")}
          disabled={!uploadSignatureImg}
          onClick={handleSaveSignature}
        >
          <Check />
        </BaseButton>
      </div>
    </div>
  );
}
