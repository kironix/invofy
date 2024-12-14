import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Features() {
  const t = useTranslations("SiteInfo.features");

  const features = [
    {
      title: t("one.title"),
      description: t("one.description"),
    },
    {
      title: t("two.title"),
      description: t("two.description"),
    },
    {
      title: t("three.title"),
      description: t("three.description"),
    },
    {
      title: t("four.title"),
      description: t("four.description"),
    },
    {
      title: t("five.title"),
      description: t("five.description"),
    },
    {
      title: t("six.title"),
      description: t("six.description"),
    },
  ];

  return (
    <div className="bg-muted">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-4 px-4 py-20 lg:px-0 lg:py-40">
        <div>
          <Badge>{t("badge")}</Badge>
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-regular text-3xl tracking-tighter md:text-5xl lg:max-w-xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-lg leading-relaxed tracking-tight text-muted-foreground lg:max-w-xl">
            {t("description")}
          </p>
        </div>
        <div className="flex w-full flex-col gap-10 pt-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={index} className="flex w-full gap-4">
                <div className="pt-1">
                  <Check size={17} />
                </div>
                <div className="space-y-1">
                  <p>{feature.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
