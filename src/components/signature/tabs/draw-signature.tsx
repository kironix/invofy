import BaseButton from "@/components/base-button";
import { Card, CardContent } from "@/components/ui/card";
import { useSignatureContext } from "@/contexts/signature-context";
import { Check, Eraser } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import SignatureColorSelector from "../components/signature-color-selector";

type DrawSignatureProps = {
  handleSaveSignature: () => void;
};

export default function DrawSignature({
  handleSaveSignature,
}: DrawSignatureProps) {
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
  );
}
