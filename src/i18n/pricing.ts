import type { Lang } from "./dictionaries";

export type PricingTier = {
  id: "demo" | "objects" | "perpetual";
  name: string;
  price: string;
  unit: string;
  desc: string;
  features: string[];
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
    "Start with a free evaluation, license individual object models, or deploy a perpetual workstation license. All licenses include the Pose6D runtime, calibration tools and documentation.",
  tiers: [
    {
      id: "demo",
      name: "Demo",
      price: "Free",
      unit: "registration only",
      desc: "Full runtime with a sample object model for bench evaluation.",
      features: [
        "Pose6D runtime (Windows / Linux)",
        "Sample USB test object model",
        "Camera calibration toolset",
        "Full documentation and setup guide",
        "Evaluation use only",
      ],
      cta: "Get free Demo license",
      priceId: "pose6d_demo_onetime",
    },
    {
      id: "objects",
      name: "Objects",
      price: "$100",
      unit: "per object model",
      desc: "Cost of creating one object model for you by us. Good way to start. You can test the your object model right away .",
      features: [
        "Everything in Demo",
        "One production object model",
        "Commercial production use",
        "Model retraining on request",
        "Email engineering support",
      ],
      cta: "Buy Objects license",
      priceId: "pose6d_objects_onetime",
      featured: true,
    },
    {
      id: "perpetual",
      name: "Perpetual",
      price: "$1,000",
      unit: "per workstation, one-time",
      desc: "Unlimited object models on one industrial workstation, keep your data private with no expiry.",
      features: [
        "Everything in Objects",
        "Unlimited object models",
        "One industrial workstation",
        "No expiry, no renewal fees",
        "Priority integration support",
      ],
      cta: "Buy Perpetual license",
      priceId: "pose6d_perpetual_onetime",
    },
  ],
  note: "Prices in USD, excluding local taxes. Volume and integrator pricing available on request — contact info@robotai.info.",
  faqTitle: "Licensing questions",
  faq: [
    {
      q: "What is the difference between Demo and Perpetual software versions?",
      a: "Demo version and Perpetual are the same. However, the Demo version will generate a small object position error once in a while. You can use the Demo version for development. When you are satisfied — purchase the Perpetual license.",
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
    "先免费评测，再按物体模型购买许可，或直接部署永久工作站许可。所有许可均包含 Pose6D 运行时、标定工具与完整文档。",
  tiers: [
    {
      id: "demo",
      name: "评测版",
      price: "免费",
      unit: "仅需注册",
      desc: "完整运行时与示例物体模型，用于台架评测。",
      features: [
        "Pose6D 运行时（Windows / Linux）",
        "示例 USB 测试物体模型",
        "相机标定工具集",
        "完整文档与安装指南",
        "仅限评测用途",
      ],
      cta: "免费获取评测许可",
      priceId: "pose6d_demo_onetime",
    },
    {
      id: "objects",
      name: "物体许可",
      price: "$100",
      unit: "每个物体模型",
      desc: "此费用用于由我们为您创建一个物体模型，是开始使用的好方式。模型创建后，您即可立即测试自己的物体模型。",
      features: [
        "包含评测版全部内容",
        "一个生产用物体模型",
        "可用于商业生产",
        "可申请模型再训练",
        "邮件技术支持",
      ],
      cta: "购买物体许可",
      priceId: "pose6d_objects_onetime",
      featured: true,
    },
    {
      id: "perpetual",
      name: "永久许可",
      price: "$1,000",
      unit: "每台工作站，一次性",
      desc: "在一台工业工作站上使用不限数量的物体模型，保护您的数据隐私，且永不过期。",
      features: [
        "包含物体许可全部内容",
        "不限物体模型数量",
        "一台工业工作站",
        "无有效期，无续费",
        "优先集成支持",
      ],
      cta: "购买永久许可",
      priceId: "pose6d_perpetual_onetime",
    },
  ],
  note: "价格以美元计，不含当地税费。批量与集成商价格请联系 info@robotai.info。",
  faqTitle: "许可常见问题",
  faq: [
    {
      q: "评测版和永久版软件有什么区别？",
      a: "评测版与永久版功能相同，但评测版偶尔会产生较小的物体定位误差。您可以先用评测版进行开发，满意后购买永久许可。",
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
    "無料評価から始めて、物体モデル単位でライセンスを購入するか、ワークステーション向けの永久ライセンスを導入できます。すべてのライセンスに Pose6D ランタイム、キャリブレーションツール、ドキュメントが含まれます。",
  tiers: [
    {
      id: "demo",
      name: "Demo",
      price: "無料",
      unit: "登録のみ",
      desc: "サンプル物体モデル付きのフル機能ランタイム。ベンチ評価向けです。",
      features: [
        "Pose6D ランタイム（Windows / Linux）",
        "USBテスト用サンプル物体モデル",
        "カメラキャリブレーションツール一式",
        "完全なドキュメントとセットアップガイド",
        "評価目的での利用のみ",
      ],
      cta: "無料の Demo ライセンスを取得",
      priceId: "pose6d_demo_onetime",
    },
    {
      id: "objects",
      name: "Objects",
      price: "$100",
      unit: "物体モデル1件あたり",
      desc: "お客様の物体モデル1件を当社が作成する費用です。最初の一歩に最適で、作成した物体モデルをすぐにお試しいただけます。",
      features: [
        "Demo のすべての内容",
        "量産用物体モデル1件",
        "商用の生産利用",
        "ご依頼に応じたモデルの再学習",
        "メールによるエンジニアリングサポート",
      ],
      cta: "Objects ライセンスを購入",
      priceId: "pose6d_objects_onetime",
      featured: true,
    },
    {
      id: "perpetual",
      name: "Perpetual",
      price: "$1,000",
      unit: "ワークステーション1台あたり・買い切り",
      desc: "産業用ワークステーション1台で物体モデル数は無制限。データを社内に保持でき、有効期限はありません。",
      features: [
        "Objects のすべての内容",
        "物体モデル数無制限",
        "産業用ワークステーション1台",
        "有効期限なし、更新料なし",
        "優先的な統合サポート",
      ],
      cta: "Perpetual ライセンスを購入",
      priceId: "pose6d_perpetual_onetime",
    },
  ],
  note: "価格は米ドル（USD）表示で、現地の税金は含まれません。ボリューム価格およびインテグレーター向け価格はお問い合わせください — info@robotai.info。",
  faqTitle: "ライセンスに関するご質問",
  faq: [
    {
      q: "Demo 版と Perpetual 版のソフトウェアの違いは何ですか？",
      a: "Demo 版と Perpetual 版は同じソフトウェアです。ただし Demo 版では、ときどき物体位置にわずかな誤差が生じます。開発には Demo 版をお使いいただけます。ご満足いただけましたら、Perpetual ライセンスをご購入ください。",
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
