"use client";

import React from "react";
import { useWizard } from "react-use-wizard";
import WizardNavigation from "./wizard-navigation";
import WizardProgress from "./wizard-progress";

interface WizardStepProps {
  children: React.ReactNode;
}

export default function WizardStep({ children }: WizardStepProps) {
  const wizard = useWizard();

  return (
    <div>
      <WizardProgress wizard={wizard} />
      <div className="my-7">{children}</div>
      <WizardNavigation />
    </div>
  );
}
