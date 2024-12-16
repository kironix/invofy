import { ToastAction } from "@/components/ui/toast";
import { toast } from "./use-toast";

const useToasts = () => {
  type SendErrorType = {
    emails: string[];
    sendPdfToMail: (emails: string[]) => void;
  };

  const newInvoiceSuccess = () => {
    toast({
      variant: "default",
      title: "Generated new invoice",
      description: "Successfully created a new invoice",
      duration: 3000,
    });
  };

  const pdfGenerationSuccess = () => {
    toast({
      variant: "default",
      title: "Your invoice has been generated!",
      description: "You can preview, download, or save it from the actions tab",
      duration: 3000,
    });
  };

  const saveInvoiceSuccess = () => {
    toast({
      variant: "default",
      title: "Saved Invoice",
      description: "Your invoice details are saved now",
      duration: 3000,
    });
  };

  const modifiedInvoiceSuccess = () => {
    toast({
      variant: "default",
      title: "Modified Invoice",
      description: "Successfully modified your invoice",
      duration: 3000,
    });
  };

  const sendPdfSuccess = () => {
    toast({
      variant: "default",
      title: "Email sent",
      description: "Your invoice has been sent to the specified email",
      duration: 3000,
    });
  };

  const sendPdfError = ({ emails, sendPdfToMail }: SendErrorType) => {
    toast({
      variant: "destructive",
      title: "Error",
      description: "Something went wrong. Try again in a moment",
      action: (
        <ToastAction onClick={() => sendPdfToMail(emails)} altText="Try again">
          Try again
        </ToastAction>
      ),
      duration: 3000,
    });
  };

  return {
    newInvoiceSuccess,
    pdfGenerationSuccess,
    saveInvoiceSuccess,
    modifiedInvoiceSuccess,
    sendPdfSuccess,
    sendPdfError,
  };
};

export default useToasts;
