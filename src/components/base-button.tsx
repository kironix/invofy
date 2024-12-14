"use client";

import { Button, ButtonProps } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import { Loader2 } from "lucide-react";
import * as React from "react";

type BaseButtonProps = {
  tooltipLabel?: string;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  loadingText?: string;
  children?: React.ReactNode;
} & ButtonProps;

export default function BaseButton({
  tooltipLabel,
  type = "button",
  loading,
  loadingText = "Loading",
  children,
  ...props
}: BaseButtonProps) {
  const isMobile = useIsMobile();

  const buttonContent = (
    <div>
      {!loading ? (
        <Button className="flex gap-2" type={type} {...props}>
          {children}
        </Button>
      ) : (
        <Button type={type} {...props} disabled>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </Button>
      )}
    </div>
  );

  if (!tooltipLabel || isMobile) {
    return buttonContent;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{buttonContent}</TooltipTrigger>
        <TooltipContent>
          <p>{tooltipLabel}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
