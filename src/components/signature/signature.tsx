"use client";

import { useEffect, useState } from "react";

// ShadCn
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Contexts
import { useSignatureContext } from "@/contexts/signature-context";

// Icons
import { FileSignature } from "lucide-react";

// Helpers
import { isDataUrl } from "@/utils/helpers";

// Types
import { SignatureTabs } from "@/types";
import { InvoiceSchemaType } from "@/utils/schemas";
import { useTranslations } from "next-intl";
import { UseFormReturn } from "react-hook-form";
import DrawSignature from "./tabs/draw-signature";
import TypeSignature from "./tabs/type-signature";
import UploadSignature from "./tabs/upload-signature";

interface SignatureModalProps {
  form: UseFormReturn<InvoiceSchemaType>;
}

export default function SignatureModal({ form }: SignatureModalProps) {
  const {
    handleCanvasEnd,
    signatureData,
    typedSignature,
    selectedFont,
    uploadSignatureImg,
    signatureRef,
  } = useSignatureContext();

  const t = useTranslations("form");

  // Modal state
  const [open, setOpen] = useState(false);

  // Modal tabs
  const [tab, setTab] = useState<string>(SignatureTabs.DRAW);

  const onTabChange = (value: string) => {
    setTab(value as string);
  };

  const signature = form.watch("details.signature.data");

  /**
   * Function that handles signature save logic for all tabs (draw, type, upload)
   */
  const handleSaveSignature = () => {
    if (tab == SignatureTabs.DRAW) {
      handleCanvasEnd();

      // This setValue was removed from handleCanvasEnd and put here to prevent
      // the signature from showing updated drawing every time drawing stops
      form.setValue("details.signature.data", signatureData, {
        shouldDirty: true,
      });

      setOpen(false);
    }

    if (tab == SignatureTabs.TYPE) {
      form.setValue(
        "details.signature",
        {
          data: typedSignature,
          fontFamily: selectedFont.name,
        },
        {
          shouldDirty: true,
        },
      );

      setOpen(false);
    }

    if (tab == SignatureTabs.UPLOAD) {
      form.setValue("details.signature.data", uploadSignatureImg, {
        shouldDirty: true,
      });
      setOpen(false);
    }
  };

  // When opening modal or switching tabs, apply signatureData to the canvas when it's available
  // Persists the signature
  useEffect(() => {
    if (open && signatureData) {
      // Access the canvas element and draw the signature
      setTimeout(() => {
        const canvas = signatureRef?.current;
        if (canvas) {
          canvas.fromDataURL(signatureData);
        }
      }, 50);
    }
  }, [open, tab]);

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="flex justify-start">
          <div className="space-y-2 text-start">
            <Label>{t("steps.summary.signature.heading")}</Label>
            {signature && isDataUrl(signature) ? (
              <img
                className="rounded-md border border-black bg-white hover:border-blue-500"
                src={signature}
                width={300}
                alt=""
              />
            ) : signature && typedSignature ? (
              <div className="flex w-[300px] items-center justify-center">
                <p
                  style={{
                    fontFamily: selectedFont.variable,
                    fontSize: 55,
                  }}
                >
                  {signature}
                </p>
              </div>
            ) : (
              <div
                style={{
                  width: "300px",
                }}
                className="flex h-[155px] flex-col items-center justify-center gap-3 rounded-md border border-black bg-gray-100 hover:border-blue-500 dark:border-white dark:bg-slate-800"
              >
                <FileSignature />
                <Label>{t("steps.summary.signature.placeholder")}</Label>
              </div>
            )}
          </div>
        </DialogTrigger>

        <DialogContent className="select-none">
          <DialogTitle>{t("steps.summary.signature.heading")}</DialogTitle>

          <Tabs value={tab} onValueChange={onTabChange}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value={SignatureTabs.DRAW}>
                {t("steps.summary.signature.draw")}
              </TabsTrigger>
              <TabsTrigger value={SignatureTabs.TYPE}>
                {t("steps.summary.signature.type")}
              </TabsTrigger>
              <TabsTrigger value={SignatureTabs.UPLOAD}>
                {t("steps.summary.signature.upload")}
              </TabsTrigger>
            </TabsList>

            {/* DRAW */}
            <DrawSignature handleSaveSignature={handleSaveSignature} />

            {/* TYPE */}
            <TypeSignature handleSaveSignature={handleSaveSignature} />

            {/* UPLOAD */}
            <UploadSignature handleSaveSignature={handleSaveSignature} />
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
}
