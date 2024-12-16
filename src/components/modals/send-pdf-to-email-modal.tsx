"use client";

import BaseButton from "@/components/base-button";
import DialogHelper from "@/components/dialog-helper";
import { Label } from "@/components/ui/label";
import { isValidEmail } from "@/utils/helpers";
import { Tag, TagInput } from "emblor";
import { useTranslations } from "next-intl";
import React, { useState } from "react";

type SendPdfToEmailModalProps = {
  sendPdfToMail: (emails: string[]) => Promise<void>;
  children: React.ReactNode;
};

export default function SendPdfToEmailModal({
  sendPdfToMail,
  children,
}: SendPdfToEmailModalProps) {
  const t = useTranslations("form.preview.sendEmail");

  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [emails, setEmails] = useState<Tag[]>([]);
  const [activeEmailIndex, setActiveEmailIndex] = useState<number | null>(null);
  const [error, setError] = useState<string>("");

  const handleSendPdf = async () => {
    if (!emails.length) {
      setError(t("errors.required"));
      return;
    }

    setLoading(true);

    const body = emails.map((email) => email.text);

    await sendPdfToMail(body).finally(() => {
      setError("");
      setLoading(false);
      setEmails([]);
      setOpen(false);
    });
  };

  return (
    <DialogHelper
      trigger={children}
      title={t("title")}
      description={t("description")}
      open={open}
      setOpen={(value) => {
        if (!value) {
          setEmails([]);
          setError("");
        }
        setOpen(value);
      }}
    >
      <div className="space-y-2 pt-2">
        <Label htmlFor="email">{t("email")}</Label>
        <TagInput
          placeholder={t("placeholder")}
          tags={emails}
          setTags={(newTags) => {
            setEmails(newTags);
            setError("");
          }}
          minTags={1}
          maxTags={5}
          activeTagIndex={activeEmailIndex}
          setActiveTagIndex={setActiveEmailIndex}
          shape="rounded"
          animation="bounce"
          inlineTags={false}
          inputFieldPosition="top"
          validateTag={(tag) => {
            if (!isValidEmail(tag)) {
              setError(t("errors.invalid"));
              return false;
            }
            return true;
          }}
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
