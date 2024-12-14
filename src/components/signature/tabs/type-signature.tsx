"use client";

import BaseButton from "@/components/base-button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSignatureContext } from "@/contexts/signature-context";
import { cn } from "@/lib/utils";
import {
  alexBrush,
  dancingScript,
  greatVibes,
  outfit,
  parisienne,
} from "@/utils/fonts";
import { Check, Eraser } from "lucide-react";
import React from "react";
import SignatureFontSelector from "../components/signature-font-selector";

type TypeSignatureProps = {
  handleSaveSignature: () => void;
};

export default function TypeSignature({
  handleSaveSignature,
}: TypeSignatureProps) {
  const {
    typedSignatureFontSize,
    selectedFont,
    setSelectedFont,
    typedSignature,
    setTypedSignature,
    typedSignatureRef,
    typedSignatureFonts,
    clearTypedSignature,
  } = useSignatureContext();

  return (
    <Card className="border-none shadow-none">
      <CardContent className="space-y-2 p-0">
        <div
          className={cn(
            "flex items-center justify-center",
            outfit.className,
            dancingScript.variable,
            parisienne.variable,
            greatVibes.className,
            alexBrush.variable,
          )}
          style={{ height: "15rem" }}
        >
          <Input
            id="typed-signature"
            ref={typedSignatureRef}
            className="h-full bg-transparent text-center"
            style={{
              fontSize: `${typedSignatureFontSize}px`,
              fontFamily: selectedFont.variable,
            }}
            type="text"
            placeholder="Signature"
            value={typedSignature}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
              setTypedSignature(e.target.value);
            }}
          />
        </div>
      </CardContent>
      <div className="flex justify-between gap-2 pt-2">
        <SignatureFontSelector
          typedSignatureFonts={typedSignatureFonts}
          selectedFont={selectedFont}
          setSelectedFont={setSelectedFont}
        />
        <div className="flex items-center gap-2">
          {typedSignature && (
            <BaseButton
              size="sm"
              tooltipLabel="Clear signature"
              variant="destructive"
              onClick={clearTypedSignature}
            >
              <Eraser />
            </BaseButton>
          )}
          <BaseButton
            size="sm"
            tooltipLabel="Save changes"
            disabled={!typedSignature}
            onClick={handleSaveSignature}
          >
            <Check />
          </BaseButton>
        </div>
      </div>
    </Card>
  );
}
