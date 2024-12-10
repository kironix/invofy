// ShadCn
import { TabsContent } from "@/components/ui/tabs";

// Components
import BaseButton from "@/components/base-button";

// Contexts
import { useSignatureContext } from "@/contexts/signature-context";

// Icons
import { Check, ImagePlus, Trash } from "lucide-react";

// Types
import { cn } from "@/lib/utils";
import { SignatureTabs } from "@/types";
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
    <TabsContent value={SignatureTabs.UPLOAD}>
      <div className="flex gap-2">
        <label
          htmlFor={uploadSignatureImg ? "" : "signature-img"}
          className={cn(
            "aspect-video h-60 w-full rounded-md border",
            uploadSignatureImg ? "cursor-default" : "cursor-pointer",
          )}
        >
          <p className="flex h-full w-full items-center justify-center text-sm font-medium text-muted-foreground">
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
          </p>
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
    </TabsContent>
  );
}
