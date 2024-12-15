// @ts-nocheck

"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useInvoiceContext } from "@/contexts/invoice-context";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";

interface NewInvoiceAlertProps {
  children: React.ReactNode;
}

export default function NewInvoiceAlert({ children }: NewInvoiceAlertProps) {
  const { newInvoice } = useInvoiceContext();

  const {
    formState: { isDirty },
  } = useFormContext();

  const [open, setOpen] = useState(false);

  const handleNewInvoice = () => {
    if (isDirty) {
      setOpen(true);
    } else {
      newInvoice();
    }
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. You might lose your data if you have
              unsaved changes
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancel}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={newInvoice}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {React.cloneElement(children as React.ReactElement, {
        onClick: handleNewInvoice,
      })}
    </>
  );
}
