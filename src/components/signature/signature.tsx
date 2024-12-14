"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useSignatureContext } from "@/contexts/signature-context";
import { cn } from "@/lib/utils";
import { InvoiceType, SignatureTabs } from "@/types";
import {
  alexBrush,
  dancingScript,
  greatVibes,
  outfit,
  parisienne,
} from "@/utils/fonts";
import { isDataUrl } from "@/utils/helpers";
import { FileSignature } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import BaseButton from "../base-button";
import DrawSignature from "./tabs/draw-signature";
import TypeSignature from "./tabs/type-signature";
import UploadSignature from "./tabs/upload-signature";

export default function SignatureModal() {
  const {
    handleCanvasEnd,
    signatureData,
    typedSignature,
    selectedFont,
    uploadSignatureImg,
    signatureRef,
  } = useSignatureContext();

  const { watch, setValue } = useFormContext<InvoiceType>();

  const t = useTranslations("form");

  const [open, setOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<string>(SignatureTabs.DRAW);

  const tabs = [
    {
      label: t("steps.summary.signature.draw"),
      value: SignatureTabs.DRAW,
    },
    {
      label: t("steps.summary.signature.type"),
      value: SignatureTabs.TYPE,
    },
    {
      label: t("steps.summary.signature.upload"),
      value: SignatureTabs.UPLOAD,
    },
  ];

  const signature = watch("details.signature.data");

  const handleSaveSignature = () => {
    if (activeTab == SignatureTabs.DRAW) {
      handleCanvasEnd();
      setValue("details.signature.data", signatureData, {
        shouldDirty: true,
      });

      setOpen(false);
    }

    if (activeTab == SignatureTabs.TYPE) {
      setValue(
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

    if (activeTab == SignatureTabs.UPLOAD) {
      setValue("details.signature.data", uploadSignatureImg, {
        shouldDirty: true,
      });
      setOpen(false);
    }
  };

  useEffect(() => {
    if (open && signatureData) {
      setTimeout(() => {
        const canvas = signatureRef?.current;
        if (canvas) {
          canvas.fromDataURL(signatureData);
        }
      }, 50);
    }
  }, [open, activeTab]);

  return (
    <div className="flex">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
          <div className="space-y-4 text-start">
            <p className="text-sm font-medium leading-none">
              {t("steps.summary.signature.heading")}
            </p>
            {signature && isDataUrl(signature) ? (
              <img
                className="rounded-md border border-black bg-white hover:border-blue-500"
                src={signature}
                width={300}
                alt="Signature"
              />
            ) : signature && typedSignature ? (
              <div
                className={cn(
                  "flex w-[300px] items-center justify-center rounded-md border",
                  outfit.className,
                  dancingScript.variable,
                  parisienne.variable,
                  greatVibes.className,
                  alexBrush.variable,
                )}
              >
                <p
                  className="text-center"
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
                className="flex h-[155px] cursor-pointer flex-col items-center justify-center gap-3 rounded-md border"
              >
                <FileSignature />
                <Label>{t("steps.summary.signature.placeholder")}</Label>
              </div>
            )}
          </div>
        </DialogTrigger>
        <DialogContent className="select-none">
          <DialogTitle>{t("steps.summary.signature.heading")}</DialogTitle>
          <div className="grid grid-cols-3 gap-2">
            {tabs.map((tab) => (
              <BaseButton
                key={tab.value}
                type="button"
                variant={activeTab === tab.value ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(tab.value)}
                className="w-full"
              >
                {tab.label}
              </BaseButton>
            ))}
          </div>
          {activeTab === SignatureTabs.DRAW && (
            <DrawSignature handleSaveSignature={handleSaveSignature} />
          )}
          {activeTab === SignatureTabs.TYPE && (
            <TypeSignature handleSaveSignature={handleSaveSignature} />
          )}
          {activeTab === SignatureTabs.UPLOAD && (
            <UploadSignature handleSaveSignature={handleSaveSignature} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
