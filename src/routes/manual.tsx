import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { LanguageProvider, useI18n } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/lang";

export const Route = createFileRoute("/manual")({
  head: () => ({
    meta: [
      { title: "Pose6D User Manual — RobotAI" },
      { name: "description", content: "Full Pose6D user manual: camera setup, object teaching, validation, robot setup, communication and troubleshooting. Available in English, Chinese and Japanese." },
      { property: "og:title", content: "Pose6D User Manual — RobotAI" },
      { property: "og:description", content: "Step-by-step Pose6D manual for 6DoF pose estimation with 2D cameras, in English, Chinese and Japanese." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ManualPage,
});

const MANUALS: Record<Lang, { src: string; title: string }> = {
  en: { src: "/user-guide/index.html", title: "Pose6D User Manual" },
  zh: { src: "/user-guide/index.zh.html", title: "Pose6D 用户手册" },
  ja: { src: "/user-guide/index.ja.html", title: "Pose6D ユーザーマニュアル" },
};

function ManualPage() {
  return (
    <LanguageProvider>
      <ManualLayout />
    </LanguageProvider>
  );
}

function ManualLayout() {
  const { lang } = useI18n();
  const { src, title } = MANUALS[lang];

  return (
    <div className="flex h-screen flex-col bg-background">
      <Navbar hashBase="/" solid section="manual" />
      <iframe
        src={src}
        title={title}
        className="w-full flex-1 border-0"
      />
    </div>
  );
}
