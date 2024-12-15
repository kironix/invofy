"use client";

import { Button } from "@/components/ui/button";
import { useTranslationContext } from "@/contexts/translation-context";
import { MoveLeft, MoveRight } from "lucide-react";
import { useWizard } from "react-use-wizard";

export default function WizardNavigation() {
  const { isFirstStep, isLastStep, previousStep, nextStep } = useWizard();

  const { _t } = useTranslationContext();

  return (
    <div className="flex items-center justify-end gap-2">
      {!isFirstStep && (
        <Button size="sm" onClick={previousStep}>
          <MoveLeft />
          {_t("form.wizard.prev")}
        </Button>
      )}
      {!isLastStep && (
        <Button size="sm" disabled={isLastStep} onClick={nextStep}>
          {_t("form.wizard.next")}
          <MoveRight />
        </Button>
      )}
    </div>
  );
}
