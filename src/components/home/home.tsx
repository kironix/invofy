import { useTranslations } from "next-intl";
import Navbar from "./navbar";

export default function Home() {
  const t = useTranslations("IndexPage");

  return (
    <div className="mx-auto w-full max-w-7xl p-4 lg:p-0">
      <Navbar />
    </div>
  );
}
