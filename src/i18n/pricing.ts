import type { Lang } from "./dictionaries";

export type PricingTier = {
  id: "demo" | "perpetual-standard" | "perpetual";
  name: string;
  price: string;
  unit: string;
  desc: string;
  features: string[];
  licenseNotice?: string;
  excludedFeatures?: string[];
  cta: string;
  priceId?: string;
  href?: string;
  featured?: boolean;
};

export type PricingDict = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tiers: PricingTier[];
  note: string;
  getLicense: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  success: {
    eyebrow: string;
    title: string;
    body: string;
    back: string;
  };
};

const en: PricingDict = {
  eyebrow: "Licensing",
  title: "Pose6D Price Options",
  subtitle:
    "Start with the free Educational version, or choose Perpetual or Perpetual + Support. All licenses include the Pose6D runtime, calibration tools and documentation.",
  tiers: [
    {
      id: "demo",
      name: "Educational version",
      price: "Free",
      unit: "no registration",
      desc: "Full runtime, unlimited object models for test and evaluation",
      features: [
        "Pose6D runtime (Windows / Linux)",
        "Runs on CPU with or without GPU (NVIDIA)",
        "Interface to multiple camera types",
        "Interface to multiple robot types",
        "Camera and camera-robot calibration",
        "Local Data Acquisition and Training (no cloud connection is required)",
        "Full documentation and setup guide",
      ],
      licenseNotice: "License evaluation only - see FAQ below",
      excludedFeatures: ["tech team support"],
      cta: "Get Software",
      href: "/download",
    },
    {
      id: "perpetual-standard",
      name: "Perpetual",
      price: "$1,000",
      unit: "registration for license",
      desc: "Full runtime, unlimited object models for test and evaluation",
      features: [
        "Pose6D runtime (Windows / Linux)",
        "Runs on CPU with or without GPU (NVIDIA)",
        "Interface to multiple camera types",
        "Interface to multiple robot types",
        "Camera and camera-robot calibration",
        "Local Data Acquisition and Training (no cloud connection is required)",
        "Full documentation and setup guide",
        "License per computer",
        "2 hours tech team support",
      ],
      cta: "Get Software",
      href: "/download",
      featured: true,
    },
    {
      id: "perpetual",
      name: "Perpetual + Support",
      price: "$3,000",
      unit: "registration for license",
      desc: "Full runtime, unlimited object models for test and evaluation",
      features: [
        "Pose6D runtime (Windows / Linux)",
        "Runs on CPU with or without GPU (NVIDIA)",
        "Interface to multiple camera types",
        "Interface to multiple robot types",
        "Camera and camera-robot calibration",
        "Local Data Acquisition and Training (no cloud connection is required)",
        "Full documentation and setup guide",
        "License per computer",
        "8 hours tech team support",
      ],
      cta: "Get Software",
      href: "/download",
    },
  ],
  note: "Prices in USD, excluding local taxes. Volume and integrator pricing available on request — contact info@robotai.info.",
  getLicense: "Get License",
  faqTitle: "Licensing questions",
  faq: [
    {
      q: "What is the difference between Educational and Perpetual software versions?",
      a: "Educational version and Perpetual are the same. However, the Educational version will generate a small object position error once in a while. You can use the Educational version for development. When you are satisfied — purchase the Perpetual license.",
    },
    {
      q: "How is a license delivered?",
      a: "After checkout you receive a license key by email, together with the activation instructions from the user guide.",
    },
    {
      q: "Can I move a perpetual license to another workstation?",
      a: "Yes. Contact us and we re-issue the activation for the new machine.",
    },
    {
      q: "Do you support purchase orders?",
      a: "Yes — for POs, framework agreements or multi-site deployments, contact info@robotai.info.",
    },
  ],
  success: {
    eyebrow: "Order confirmed",
    title: "Thank you for your purchase",
    body: "Your payment was received. Your license key is shown below and is always available on your My Licenses page. Questions? Contact info@robotai.info.",
    back: "Back to pricing",
  },
};

const zh: PricingDict = {
  eyebrow: "授权许可",
  title: "Pose6D 价格方案",
  subtitle:
    "先使用免费的教育版，或选择永久版或永久版 + 技术支持。所有许可均包含 Pose6D 运行时、标定工具与完整文档。",
  tiers: [
    {
      id: "demo",
      name: "教育版",
      price: "免费",
      unit: "无需注册",
      desc: "完整运行时，不限物体模型数量，用于测试和评测",
      features: [
        "Pose6D 运行时（Windows / Linux）",
        "在 CPU 上运行，可搭配或不搭配 GPU（NVIDIA）",
        "支持多种相机类型的接口",
        "支持多种机器人类型的接口",
        "相机标定及相机与机器人标定",
        "本地数据采集与训练（无需连接云端）",
        "完整文档与安装指南",
      ],
      licenseNotice: "许可仅限评测 - 请参阅下方常见问题",
      excludedFeatures: ["技术团队支持"],
      cta: "获取软件",
      href: "/download",
    },
    {
      id: "perpetual-standard",
      name: "永久版",
      price: "$1,000",
      unit: "注册以获取许可",
      desc: "完整运行时，不限物体模型数量，用于测试和评测",
      features: [
        "Pose6D 运行时（Windows / Linux）",
        "在 CPU 上运行，可搭配或不搭配 GPU（NVIDIA）",
        "支持多种相机类型的接口",
        "支持多种机器人类型的接口",
        "相机标定及相机与机器人标定",
        "本地数据采集与训练（无需连接云端）",
        "完整文档与安装指南",
        "每台计算机一份许可",
        "2 小时技术团队支持",
      ],
      cta: "获取软件",
      href: "/download",
      featured: true,
    },
    {
      id: "perpetual",
      name: "永久版 + 技术支持",
      price: "$3,000",
      unit: "注册以获取许可",
      desc: "完整运行时，不限物体模型数量，用于测试和评测",
      features: [
        "Pose6D 运行时（Windows / Linux）",
        "在 CPU 上运行，可搭配或不搭配 GPU（NVIDIA）",
        "支持多种相机类型的接口",
        "支持多种机器人类型的接口",
        "相机标定及相机与机器人标定",
        "本地数据采集与训练（无需连接云端）",
        "完整文档与安装指南",
        "每台计算机一份许可",
        "8 小时技术团队支持",
      ],
      cta: "获取软件",
      href: "/download",
    },
  ],
  note: "价格以美元计，不含当地税费。批量与集成商价格请联系 info@robotai.info。",
  getLicense: "获取许可",
  faqTitle: "许可常见问题",
  faq: [
    {
      q: "教育版和永久版软件有什么区别？",
      a: "教育版与永久版功能相同，但教育版偶尔会产生较小的物体定位误差。您可以先用教育版进行开发，满意后购买永久许可。",
    },
    {
      q: "许可如何交付？",
      a: "完成付款后，许可密钥与激活说明将发送至您结账时使用的邮箱。",
    },
    {
      q: "永久许可可以更换工作站吗？",
      a: "可以。请联系我们，我们会为新设备重新签发激活信息。",
    },
    {
      q: "是否支持采购订单（PO）？",
      a: "支持。采购订单、框架协议或多站点部署请联系 info@robotai.info。",
    },
  ],
  success: {
    eyebrow: "订单已确认",
    title: "感谢您的购买",
    body: "我们已收到您的付款。您的许可密钥显示在下方，也可随时在“我的许可”页面查看。如有疑问，请联系 info@robotai.info。",
    back: "返回价格页",
  },
};

const ja: PricingDict = {
  eyebrow: "ライセンス",
  title: "Pose6D 価格プラン",
  subtitle:
    "無料の教育版から始めるか、永久版または永久版 + サポートをお選びいただけます。すべてのライセンスに Pose6D ランタイム、キャリブレーションツール、ドキュメントが含まれます。",
  tiers: [
    {
      id: "demo",
      name: "教育版",
      price: "無料",
      unit: "登録不要",
      desc: "フル機能ランタイム。テストと評価用の物体モデル数は無制限です",
      features: [
        "Pose6D ランタイム（Windows / Linux）",
        "CPUで動作、GPU（NVIDIA）の有無を問わず利用可能",
        "複数のカメラタイプへのインターフェース",
        "複数のロボットタイプへのインターフェース",
        "カメラおよびカメラ・ロボットのキャリブレーション",
        "ローカルでのデータ取得と学習（クラウド接続不要）",
        "完全なドキュメントとセットアップガイド",
      ],
      licenseNotice: "ライセンスは評価専用 - 下記のFAQをご覧ください",
      excludedFeatures: ["技術チームによるサポート"],
      cta: "ソフトウェアを入手",
      href: "/download",
    },
    {
      id: "perpetual-standard",
      name: "永久版",
      price: "$1,000",
      unit: "ライセンス取得のための登録",
      desc: "フル機能ランタイム。テストと評価用の物体モデル数は無制限です",
      features: [
        "Pose6D ランタイム（Windows / Linux）",
        "CPUで動作、GPU（NVIDIA）の有無を問わず利用可能",
        "複数のカメラタイプへのインターフェース",
        "複数のロボットタイプへのインターフェース",
        "カメラおよびカメラ・ロボットのキャリブレーション",
        "ローカルでのデータ取得と学習（クラウド接続不要）",
        "完全なドキュメントとセットアップガイド",
        "コンピューターごとのライセンス",
        "技術チームによる2時間のサポート",
      ],
      cta: "ソフトウェアを入手",
      href: "/download",
      featured: true,
    },
    {
      id: "perpetual",
      name: "永久版 + サポート",
      price: "$3,000",
      unit: "ライセンス取得のための登録",
      desc: "フル機能ランタイム。テストと評価用の物体モデル数は無制限です",
      features: [
        "Pose6D ランタイム（Windows / Linux）",
        "CPUで動作、GPU（NVIDIA）の有無を問わず利用可能",
        "複数のカメラタイプへのインターフェース",
        "複数のロボットタイプへのインターフェース",
        "カメラおよびカメラ・ロボットのキャリブレーション",
        "ローカルでのデータ取得と学習（クラウド接続不要）",
        "完全なドキュメントとセットアップガイド",
        "コンピューターごとのライセンス",
        "技術チームによる8時間のサポート",
      ],
      cta: "ソフトウェアを入手",
      href: "/download",
    },
  ],
  note: "価格は米ドル（USD）表示で、現地の税金は含まれません。ボリューム価格およびインテグレーター向け価格はお問い合わせください — info@robotai.info。",
  getLicense: "ライセンスを取得",
  faqTitle: "ライセンスに関するご質問",
  faq: [
    {
      q: "教育版と Perpetual 版のソフトウェアの違いは何ですか？",
      a: "教育版と Perpetual 版は同じソフトウェアです。ただし教育版では、ときどき物体位置にわずかな誤差が生じます。開発には教育版をお使いいただけます。ご満足いただけましたら、Perpetual ライセンスをご購入ください。",
    },
    {
      q: "ライセンスはどのように届きますか？",
      a: "購入手続きの完了後、ライセンスキーと、ユーザーガイドに記載の認証手順をメールでお送りします。",
    },
    {
      q: "永久ライセンスを別のワークステーションに移せますか？",
      a: "はい。ご連絡いただければ、新しいマシン用に認証を再発行します。",
    },
    {
      q: "注文書（PO）での購入に対応していますか？",
      a: "はい — 注文書、基本契約、複数拠点への導入については info@robotai.info までご連絡ください。",
    },
  ],
  success: {
    eyebrow: "ご注文を確認しました",
    title: "ご購入ありがとうございます",
    body: "お支払いを受領しました。ライセンスキーは下に表示されており、プロフィールページの「ライセンス」でいつでも確認できます。ご質問は info@robotai.info までお問い合わせください。",
    back: "価格ページへ戻る",
  },
};

export const pricingDict: Record<Lang, PricingDict> = { en, zh, ja };
