import InvoiceGenerator from "@/components/home/invoice-generator";
import Navbar from "@/components/home/navbar";

export default function Page() {
  return (
    <div>
      <Navbar />
      <div className="mx-auto w-full max-w-7xl p-4 lg:p-0">
        <InvoiceGenerator />
      </div>
    </div>
  );
}
