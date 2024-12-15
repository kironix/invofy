"use client";

import BaseButton from "@/components/base-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isValidEmail } from "@/utils/helpers";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import DialogHelper from "../dialog-helper";

type SendPdfToEmailModalProps = {
  sendPdfToMail: (email: string) => Promise<void>;
  children: React.ReactNode;
};

export default function SendPdfToEmailModal({
  sendPdfToMail,
  children,
}: SendPdfToEmailModalProps) {
  const t = useTranslations("form.preview.sendEmail");

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSendPdf = async () => {
    if (!email) {
      return setError(t("errors.required"));
    }

    setLoading(true);

    if (isValidEmail(email)) {
      await sendPdfToMail(email).finally(() => {
        setError("");
        setLoading(false);
        setEmail("");
        setOpen(false);
      });
    } else {
      setLoading(false);
      setError(t("errors.invalid"));
    }
  };

  return (
    <DialogHelper
      trigger={children}
      title={t("title")}
      description={t("description")}
      open={open}
      setOpen={(value) => {
        if (!value) {
          setEmail("");
          setError("");
        }
        setOpen(value);
      }}
    >
      <div className="space-y-2 pt-2">
        <Label htmlFor="email">{t("email")}</Label>
        <Input
          id="email"
          type="email"
          placeholder={t("placeholder")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {!loading && error && (
          <p className="pt-3 text-xs text-destructive">{error}</p>
        )}
        <div className="flex justify-end pt-3">
          <BaseButton
            size="sm"
            loading={loading}
            loadingText={t("sending")}
            onClick={handleSendPdf}
          >
            {t("send")}
          </BaseButton>
        </div>
      </div>
    </DialogHelper>
  );
}
