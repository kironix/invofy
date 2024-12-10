"use client";

// React Signature Canvas
import SignatureCanvas from "react-signature-canvas";

// ShadCn
import { Card, CardContent } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";

// Components
import BaseButton from "@/components/base-button";
import SignatureColorSelector from "../components/signature-color-selector";

// Contexts
import { useSignatureContext } from "@/contexts/signature-context";

// Icons
import { Check, Eraser } from "lucide-react";

// Types
import { SignatureTabs } from "@/types";
import { useTranslations } from "next-intl";

type DrawSignatureProps = {
  handleSaveSignature: () => void;
};

export default function DrawSignature({
  handleSaveSignature,
}: DrawSignatureProps) {
  const t = useTranslations("form.steps.summary.signature");

  const {
    signatureData,
    signatureRef,
    colors,
    selectedColor,
    handleColorButtonClick,
    clearSignature,
    handleCanvasEnd,
  } = useSignatureContext();

  return (
    <TabsContent value={SignatureTabs.DRAW}>
      <Card className="border-none shadow-none">
        <CardContent className="space-y-2 p-0">
          <div
            style={{
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            {/* Signature Canvas to draw signature */}
            <SignatureCanvas
              velocityFilterWeight={1} // Adjust the velocityFilterWeight to make the pen lighter
              minWidth={1.4} // Adjust the minWidth for a finer line
              maxWidth={1.4} // Adjust the maxWidth for a finer line
              throttle={0}
              ref={signatureRef}
              penColor={selectedColor}
              canvasProps={{
                style: {
                  background: "#efefef",
                  borderRadius: "10px",
                  width: "100%",
                  height: "15rem",
                },
              }}
              onEnd={handleCanvasEnd}
            />
          </div>
        </CardContent>
        <div className="flex justify-between gap-2 pt-2">
          {/* Color selector */}
          <SignatureColorSelector
            colors={colors}
            selectedColor={selectedColor}
            handleColorButtonClick={handleColorButtonClick}
          />

          <div className="flex items-center gap-2">
            {signatureData && (
              <BaseButton
                size="sm"
                tooltipLabel="Clear the signature board"
                variant="destructive"
                onClick={clearSignature}
              >
                <Eraser />
              </BaseButton>
            )}
            <BaseButton
              size="sm"
              tooltipLabel="Save changes"
              disabled={!signatureData}
              onClick={handleSaveSignature}
            >
              <Check />
            </BaseButton>
          </div>
        </div>
      </Card>
    </TabsContent>
  );
}
