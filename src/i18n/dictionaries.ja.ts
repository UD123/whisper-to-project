import type { Dict } from "./dictionaries";

export const ja: Dict = {
  langName: "日本語",
  nav: {
    links: [
      { label: "技術", href: "#technology" },
      { label: "用途", href: "#use-cases" },
      { label: "導入フロー", href: "#workflow" },
      { label: "エコシステム", href: "#ecosystem" },
      { label: "仕様", href: "#specs" },
      { label: "カタログ", href: "#objects" },
      { label: "会社概要", href: "#about" },
      { label: "FAQ", href: "#faq" },
      { label: "評価依頼", href: "#evaluation" },
    ],
    live: "Live 6DOF",
    product: "製品",
    docs: "ドキュメント",
    download: "ダウンロード",
    pricing: "価格",
    account: "プロフィール",
    manual: "マニュアル",
    demo: "デモを依頼",
    language: "言語",
  },
  hero: {
    badge: "ディープテック · 産業用コンピュータビジョン",
    title: "フィジカルAI：標準的な2D RGBカメラによる6DOF物体姿勢推定",
    subtitle:
      "標準的なカメラを3D計測デバイスに変えます。正確な3D座標 (Tx, Ty, Tz, Rx, Ry, Rz) を30 ms未満、サブミリメートル精度で検出。クラウド接続も、高価な3D LiDARやステレオセンサーも不要です。",
    ctaPrimary: "技術デモを予約",
    ctaSecondary: "仕様",
    ctaTechnology: "技術",
    ctaApplications: "用途",
    stats: [
      ["速度", "< 30 ms", "1 MPix · GPU"],
      ["精度", "サブミリメートル", "並進 + 回転"],
      ["コスト", "最大80%削減", "3Dスキャナー比"],
      ["展開地域", "グローバル", "韓国 • ポーランド • 中国 • 日本"],
    ],
    viewport: "CAM_01 · RGB stream · 1080P",
    live: "live",
  },
  trust: [
    { value: "10+", label: "稼働中の産業パイロット", sub: "実際の生産環境" },
    { value: "< 30 ms", label: "レイテンシ", sub: "NVIDIA GPUアクセラレーション" },
    { value: "グローバル", label: "導入実績", sub: "中国 · 日本 · シンガポール" },
  ],
  clients: {
    eyebrow: "産業分野のチームに選ばれています",
    note: "RobotAIの技術を採用しているメーカーおよびインテグレーターの一部です。",
  },
  technology: {
    eyebrow: "01 — 技術",
    title: "比較：従来の3DビジョンとRobotAI",
    subtitle: "量産レベルのロボットビジョンで最も重要な5つの観点から直接比較します。",
    legacyTitle: "従来の3Dビジョン・LiDAR",
    modernTitle: "RobotAI 2D RGBエンジン",
    rows: [
      {
        dimension: "ハードウェアコストと設備投資",
        legacy: "高価な産業用3Dセンサー、LiDAR、ハイエンドの処理サーバーが必要。",
        modern:
          "低コストな構成 — 標準的なRGBカメラ（小型USBカメラを含む）と一般的な産業用PCで動作します。",
      },
      {
        dimension: "表面・材質の制約",
        legacy: "研磨金属、反射するボルト、半透明部品では検出不能、または大きなノイズが発生。",
        modern:
          "材質を問わない — 光沢・反射・複数テクスチャの部品も問題なく扱えます。",
      },
      {
        dimension: "影・エッジ・遮蔽",
        legacy: "鋭い輪郭での誤差が大きく、アクティブ光源による死角が生じる。",
        modern:
          "6DOFを直接出力 — 鮮明なRGBコントラストと視覚的なエッジを利用し、XYZと回転ベクトルを即座に出力します。",
      },
      {
        dimension: "設置の柔軟性と距離範囲",
        legacy: "作業距離の自由度が低く、キャリブレーション範囲も固定的。",
        modern:
          "自由度の高い設置 — カメラと対象物の距離を調整でき、省スペースで設置できます。",
      },
      {
        dimension: "処理負荷",
        legacy: "複雑な点群セグメンテーションアルゴリズムが必要で、性能のボトルネックが大きい。",
        modern:
          "30 ms未満の推論 — 点群処理の負荷なしに、軽量な処理で座標を高速に出力します。",
      },
    ],
  },
  applications: {
    eyebrow: "02 — 用途",
    title: "現場で実証された産業アプリケーション",
    subtitle: "対象物の位置や向きが一定でない「ピック＆プレース」の課題を解決します。",
    items: {
      bin_picking: {
        title: "ランダムビンピッキング",
        desc: "小型部品、反射するボルト、深い箱の中でばら積みされた部品。",
      },
      machine_tending: {
        title: "マシンテンディング",
        desc: "正確な位置決め、CNCへのロード／アンロード、プレス作業。",
      },
      object_localization: {
        title: "単一・複数物体の3D位置検出",
        desc: "研磨金属、半透明プラスチック、小型ボルト、ラミネート品。",
      },
      palletizing: {
        title: "パレタイジング・デパレタイジング",
        desc: "段ボール箱、4個積み、変化の多い倉庫物流。",
      },
      assembly: {
        title: "精密位置決め・組立",
        desc: "コネクタ挿入、電子基板の位置合わせ、軌道追従。",
      },
      agv_docking: {
        title: "AGV・フォークリフト・パレットドッキング",
        desc: "積載状態が変化する条件でのパレット相対位置決め。",
      },
      agritech: {
        title: "アグリテック／特殊用途",
        desc: "キノコの生育分析、葉の検出、花の切断位置推定。",
      },
      fast_tracking: {
        title: "高速トラッキング／移動ガントリー",
        desc: "移動ガントリー上の大型部品をリアルタイムに6DOF追跡 — 1フレーム30 ms未満。",
      },
    },
    ctaEyebrow: "お客様の部品",
    ctaTitle: "リストにない場合は、部品をお送りください。",
    ctaDesc:
      "反射・半透明・変形する部品でも、お客様の形状と表面で姿勢推定の評価を実施します。",
    ctaButton: "評価を依頼",
  },
  fastTracking: {
    eyebrow: "高速トラッキング",
    title: "産業用高速トラッキングアプリケーション",
    subtitle:
      "移動ガントリー上の大型部品をライブで6DOF追跡 — 対象物が移動・回転し、速度が変わっても姿勢を捉え続けます。",
    stats: [
      {
        label: "速度",
        value: "1フレーム < 30 ms",
        desc: "カメラのフルフレームレートでリアルタイムに姿勢を出力 — ロボットがビジョンを待つことはありません。",
      },
      {
        label: "精度",
        value: "サブミリメートル",
        desc: "大型でテクスチャの少ない部品でも、並進・回転を安定して推定します。",
      },
      {
        label: "堅牢性",
        value: "連続ロック",
        desc: "動き、部分的な遮蔽、向きの変化があっても追跡を維持します。",
      },
    ],
  },
  workflow: {
    eyebrow: "03 — 導入フロー",
    title: "3ステップの導入フロー",
    subtitle: "任意のカメラと産業用ロボットアームを、3つの簡単なステップで接続します。",
    steps: [
      {
        n: "01",
        title: "物体スキャン",
        desc: "1台のRGBカメラで、対象物をさまざまな位置と角度から撮影します。",
      },
      {
        n: "02",
        title: "モデル生成",
        desc: "記録した画像データにアノテーションを行い、1つのAI物体モデルを構築します。",
      },
      {
        n: "03",
        title: "位置推定",
        desc: "リアルタイムの姿勢推定で物体を検出し、6DOFベクトルをロボットへ送信します。",
      },
    ],
    mediaLabel: "物体スキャン · STEP 01/03",
    suiteEyebrow: "03.1 — ソフトウェアスイート",
    suiteTitle: "モジュール式ソフトウェアスイート",
    modules: [
      {
        id: "MODULE 1",
        name: "Pose6D データ取得・キャリブレーション",
        platform: "Windows / Linux スタンドアロンアプリケーション",
        fns: [
          "カメラ接続",
          "スキャンデータの取得",
          "カメラの自動キャリブレーション",
          "ロボット–カメラのハンドアイキャリブレーション",
        ],
      },
      {
        id: "MODULE 2",
        name: "Label6D AI物体モデラー",
        platform: "Windows / クラウドアプリケーション",
        fns: [
          "簡単なデータアノテーション",
          "AIモデルの生成",
          "スタンドアロンソフトウェアまたはフルマネージドサービス",
        ],
      },
      {
        id: "MODULE 3",
        name: "Pose6D ランタイムエンジン",
        platform: "Windows / Linux 高性能アプリケーション",
        fns: [
          "ライブストリームの取得",
          "物体の6DOF姿勢をリアルタイム計算",
          "産業用プロトコルへ直接出力",
        ],
      },
    ],
  },
  ecosystem: {
    eyebrow: "04 — エコシステム",
    title: "幅広いハードウェアとプロトコルに対応",
    subtitle:
      "ベンダーロックインなし。お使いの産業用カメラやロボットアームとスムーズに統合できます。",
    groups: ["カメラブランド", "ロボットブランド", "通信プロトコル", "コンピューティング環境"],
    computing: ["Windows 産業用PC", "Linux 産業用PC", "NVIDIA GPU（最高性能）またはCPU"],
    cameraExtra: [],
  },
  specs: {
    eyebrow: "05 — 仕様",
    title: "技術仕様",
    subtitle: "統合計画に役立つ、量産対応の性能指標です。",
    rows: [
      ["推論速度", "30 ms未満（NVIDIA GPUアクセラレーション）"],
      ["出力データ", "6DOFベクトルを直接出力 (XYZ + RxRyRz)"],
      [
        "対応カメラ",
        "標準RGBカメラ、産業用カメラ（Basler、IDS、Balluff、RealSense、USB RGB）",
      ],
      ["対応プロトコル", "TCP/IP、MODBUS、REST API、ROS、ROS2"],
      ["ロボット連携", "Universal Robots、Fanuc、Kuka、ABB、Yaskawa など"],
    ],
  },
  catalog: {
    eyebrow: "06 — カタログ",
    title: "学習済み物体の対応カタログ",
    subtitle: "多様な形状・表面特性で実証された3D姿勢検出。",
    galleryTitle: "検出した物体 — 例",
    galleryNote: "画像をクリックすると原寸で表示します",
    galleryClose: "閉じる",
    categories: [
      {
        label: "部品・金属",
        items: [
          "カバー",
          "リング",
          "ボルト",
          "反射するノブ",
          "金属ハウジング",
          "プロファイル",
          "プレート",
          "コネクタ",
          "フランジ",
          "工具",
        ],
      },
      {
        label: "容器・包装",
        items: ["段ボール箱", "単品の箱", "パッケージ", "ボトル", "カップ", "トレー", "ケース"],
      },
      {
        label: "電子機器・テック",
        items: ["電子基板", "PCBアセンブリ", "スマートフォン筐体", "計器"],
      },
      {
        label: "難しい材質",
        items: ["反射部品", "半透明プラスチック", "光沢のある研磨金属", "布・繊維", "ハンガー"],
      },
      {
        label: "農産物・有機物",
        items: ["農産物", "キノコ", "葉・花"],
      },
    ],
  },
  about: {
    eyebrow: "07 — 会社概要",
    title: "RobotAIについて",
    body: "当社は産業オートメーションを革新するディープテックのソフトウェア企業です。複雑で高価な3DハードウェアやLiDARを、高性能なRGBベースのビジョンアルゴリズムに置き換えることで、ロボットシステムに材質を問わない即時の6DOF認識を、従来よりはるかに低いコストで提供します。",
  },
  faq: {
    eyebrow: "08 — FAQ",
    title: "FAQ",
    subtitle: "エンジニアリング部門や購買部門からよくいただく質問です。",
    items: [
      {
        q: "高価なカメラやLiDARを新たに購入する必要はありますか？",
        a: "いいえ。RobotAIはハードウェアを選ばず、すでにお持ちの標準的な産業用カメラや小型USB RGBカメラで動作します。",
      },
      {
        q: "統合にはどのくらいの期間がかかりますか？",
        a: "標準的な産業用プロトコル（ROS、ROS2、Modbus、TCP/IP）を使用し、通常は数日で統合できます。",
      },
      {
        q: "カスタム部品の評価はどのように行われますか？",
        a: "フォームから部品形状と用途をお送りください。当社のエンジンでお客様の部品に対する姿勢推定の評価を行い、精度と性能の指標をご報告します。",
      },
      {
        q: "処理に必要なハードウェアは何ですか？",
        a: "30 ms未満の推論には、NVIDIA GPUを搭載した標準的なWindowsまたはLinuxの産業用PCをご用意ください。",
      },
    ],
  },
  demo: {
    eyebrow: "09 — 評価依頼",
    title: "お客様の製造部品でRobotAIをお試しください",
    subtitle: "部品形状と用途をお送りください。お客様の部品で姿勢推定の評価を行い、結果をお返しします。",
    name: "お名前",
    namePlaceholder: "山田 太郎",
    email: "勤務先メールアドレス",
    emailPlaceholder: "taro@factory.co.jp",
    company: "会社名",
    companyPlaceholder: "山田精密工業株式会社",
    application: "用途",
    applicationPlaceholder: "用途を選択",
    options: ["ビンピッキング", "マシンテンディング", "組立", "その他"],
    interest: "ご関心の分野",
    interestPlaceholder: "選択してください",
    interestOptions: { Technical: "技術", Business: "ビジネス", Investor: "投資" },
    notes: "備考・ご質問",
    notesPlaceholder: "部品、カメラ、ロボットについてお知らせください。",
    sending: "送信中…",
    errorTitle: "送信できませんでした",
    errorDesc: "接続を確認して再度お試しいただくか、info@robotai.info までご連絡ください。",
    submit: "カスタム評価を依頼",
    submitted: "送信しました ✓",
    toastTitle: "ご依頼を受け付けました",
    toastDesc: "エンジニアリングチームが1営業日以内にご連絡します。",
  },
  download: {
    eyebrow: "Pose6D",
    title: "ソフトウェアダウンロード",
    subtitle: "お使いのプラットフォーム向けのPose6Dランタイムとキャリブレーションツールをダウンロードできます。",
    windows: {
      title: "Windows",
      desc: "Windows 10/11用インストーラー。Pose6Dランタイム、データ取得ユーティリティ、カメラドライバーを含みます。",
      button: "Windows版をダウンロード",
      note: "GitHubリリースから直接ダウンロードします。",
    },
    linux: {
      title: "Linux",
      desc: "Linux産業用PC向けビルド。Ubuntu 22.04 LTSおよび互換ディストリビューションで動作確認済みです。",
      file: "Pose6D-1815",
      button: "Linux版をダウンロード",
      note: "GitHubリリースから直接ダウンロードします。",
    },
    objects: {
      eyebrow: "物体ライブラリ",
      title: "テスト用物体",
      desc: "用意済みの物体ファイルをダウンロードして、お手元の環境でPose6Dをテスト・評価できます。",
      items: [
        {
          name: "Bricks（レンガ）",
          desc: "姿勢推定のテスト、ティーチング、検証に使える標準的なレンガの物体ファイルです。",
          file: "bricks-15.zip",
          button: "Bricksをダウンロード",
          href: "https://github.com/RobotAI-Global/pose6d-deploy/releases/download/v01.15-object-bricks/bricks-15.zip",
          note: "GitHubリリースから直接ダウンロードします。",
        },
        {
          name: "反射する金属部品",
          desc: "光沢があり難易度の高い表面での姿勢推定テスト、ティーチング、検証に使える反射金属の物体ファイルです。",
          file: "hamlet-logitec-03.zip",
          button: "反射する金属部品をダウンロード",
          href: "https://github.com/RobotAI-Global/pose6d-deploy/releases/download/v01.18-robot-vision-objects/hamlet-logitec-03.zip",
          note: "GitHubリリースから直接ダウンロードします。",
        },
      ],
    },
    manual: {
      eyebrow: "ドキュメント",
      title: "ユーザーガイド",
      desc: "Pose6Dのユーザーガイド全文をブラウザでご覧いただけます。",
      button: "マニュアルを開く",
      note: "セットアップ、ティーチング、学習、検証の手順。",
    },
  },
  footer: {
    ctaTitle: "ロボットビジョンをアップグレードしませんか？",
    ctaPrimary: "デモを予約",
    ctaSecondary: "YouTubeで実際の技術デモを見る (@sensor3d)",
    tagline:
      "標準的な2D RGBカメラによる6DOF物体姿勢推定。産業オートメーションチームのために開発されました。",
    presence: "RobotAI Ltd. | グローバル拠点：韓国 • ポーランド • 中国 • 日本",
    links: [
      { label: "利用規約（Usage Agreement）", href: "/usage-agreement" },
      { label: "ご利用条件", href: "#" },
      { label: "プライバシーポリシー", href: "#" },
      { label: "LinkedIn プロフィール", href: "https://www.linkedin.com/company/robotai/home/" },
    ],
    rights: "© 2025-2026 RobotAI Ltd. All rights reserved.",
  },
};
