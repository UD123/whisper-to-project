import type { Guide } from "./guide";

export const guideJa: Guide = {
  "meta": {
    "eyebrow": "ドキュメント",
    "title": "Pose6D — はじめに",
    "subtitle": "インストールからロボットの稼働まで、3D姿勢推定の主な手順。"
  },
  "instructions": {
    "title": "手順",
    "expand": "すべて展開",
    "collapse": "すべて折りたたむ"
  },
  "overview": {
    "title": "概要",
    "body": [
      "このページでは、Pose6Dで6DOF姿勢推定を行うための主な手順を説明します。マニュアルの簡易版であり、ここに記載するパラメータはすべて完全版と一致しています。",
      "完全版マニュアルの最新版は、いつでもRobotAIにご請求いただけます。開始に必要な情報はすべてこのページにあり、外部の資料は不要です。"
    ]
  },
  "steps": {
    "eyebrow": "11ステップ",
    "title": "単一物体の姿勢推定の主な手順",
    "subtitle": "全11ステップ。ステップをクリックすると該当する手順へ移動します。",
    "items": [
      {
        "n": "01",
        "title": "ソフトウェアを入手する",
        "detail": "無料のPOC版（CPUのみ）とドキュメントをダウンロードします。",
        "href": "#get-software"
      },
      {
        "n": "02",
        "title": "ハードウェア要件とインストール",
        "detail": "PCを準備してPose6Dをインストールし、付属のUSBテストデータで動作を確認します。",
        "href": "#installation"
      },
      {
        "n": "03",
        "title": "セットアップを決める",
        "detail": "カメラ、作業距離、画像内での物体サイズ。",
        "href": "#optics"
      },
      {
        "n": "04",
        "title": "画像データを収集する",
        "detail": "セットアップに合わせて、物体をさまざまな位置から撮影します。",
        "href": "#scanning"
      },
      {
        "n": "05",
        "title": "カメラキャリブレーション",
        "detail": "印刷したチェッカーボードパターンでキャリブレーションを実行します。",
        "href": "#calibration"
      },
      {
        "n": "06",
        "title": "物体の寸法を提供する",
        "detail": "部品を測定し、サイズ情報を用意します。",
        "href": "#measurements"
      },
      {
        "n": "07",
        "title": "物体データをアップロードする",
        "detail": "画像、キャリブレーション、サイズデータをRobotAIへ送ります。",
        "href": "#upload-data"
      },
      {
        "n": "08",
        "title": "RobotAIがモデルを作成",
        "detail": "お客様の部品用のモデルを学習し、お返しします。",
        "href": "#model"
      },
      {
        "n": "09",
        "title": "検出をテストする",
        "detail": "USBモデルと同じ手順で結果を確認します。",
        "href": "#test-detection"
      },
      {
        "n": "10",
        "title": "ハンドアイキャリブレーション",
        "detail": "結果をロボットの座標系へ変換します。",
        "href": "#robot-calibration"
      },
      {
        "n": "11",
        "title": "ロボット通信",
        "detail": "出力をコントローラへ接続します — インターフェースは柔軟に対応できます。",
        "href": "#communication"
      }
    ],
    "soon": "RobotAI側の作業"
  },
  "video": {
    "eyebrow": "ビデオガイド",
    "title": "USB物体でPose6Dを起動してテストする方法",
    "subtitle": "インストールから最初の検出実行までを通して解説します。",
    "label": "POSE6D · USB QUICK START",
    "key": "usb-quickstart"
  },
  "getSoftware": {
    "eyebrow": "01 — ソフトウェアを入手する",
    "title": "無料のPOC版をダウンロード",
    "subtitle": "概念実証（POC）ビルドは無料で、CPUのみで動作します — GPUは不要です。",
    "bullets": [
      "Windows 10/11用 Pose6D POCビルド（CPUのみ）",
      "ドキュメント — 簡易版がこのページです",
      "インストール確認用の usb_test サンプルデータ（セクション02）"
    ],
    "hint": "ダウンロードリンクと usb_test アーカイブは、ご依頼に応じてRobotAIが提供します。",
    "cta": "ダウンロードリンクを依頼"
  },
  "installation": {
    "eyebrow": "02 — ハードウェアとソフトウェアのインストール",
    "title": "Pose6Dをインストールし、約15分で動作確認",
    "subtitle": "このセクションの内容はすべて、Windows 10/11で動作する無料のPOCビルド（CPUのみ）に関するものです。",
    "requirementsTitle": "要件",
    "requirements": [
      {
        "k": "オペレーティングシステム",
        "v": "Windows 10/11",
        "note": "POCビルドはWindows専用です"
      },
      {
        "k": "メモリ",
        "v": "8 GB以上",
        "note": "メモリが多いほど読み込みが速くなります"
      },
      {
        "k": "GPU",
        "v": "不要",
        "note": "CPUビルドはGPU版より低速です"
      },
      {
        "k": "CUDA",
        "v": "必要な場合があります",
        "note": "マニュアルのトラブルシューティングページを参照"
      },
      {
        "k": "カメラドライバー",
        "v": "USBはWindows 10/11に標準搭載",
        "note": "その他のカメラはカスタマイズが必要です — RobotAIにお問い合わせください"
      }
    ],
    "callout": {
      "label": "重要",
      "text": "セットアップとカメラ選定では、正確な結果を得るために、物体が画像内で少なくとも 250 × 250 ピクセルを占める必要があります。"
    },
    "diagramLabel": "設置例 · カメラ → PC → ロボットコントローラ",
    "diagramCaption": "カメラ、RobotAIコンピュータ、ロボットコントローラの接続例。",
    "installTitle": "ソフトウェアのインストール",
    "installSteps": [
      {
        "title": "インストーラーをダウンロード",
        "body": "Pose6D-XXXX-cpu.exe をコンピュータ上のフォルダに保存します。XXXX はバージョン番号です。",
        "path": "C:\\RobotAI\\SW",
        "file": "Pose6D-XXXX-cpu.exe"
      },
      {
        "title": "部品ディレクトリを作成",
        "body": "このフォルダに、扱うすべての物体を保存します。",
        "path": "C:\\RobotAI\\Parts"
      },
      {
        "title": "テストデータをダウンロード",
        "body": "usb_test.zip を入手します — インストール確認に使う基準物体です。",
        "file": "usb_test.zip"
      },
      {
        "title": "部品ディレクトリに展開",
        "body": "下記の構成を持つ usb_test フォルダができます。",
        "path": "C:\\RobotAI\\Parts\\usb_test"
      }
    ],
    "fileSoon": "リンクはご依頼ください",
    "structureLabel": "usb_test · フォルダ構成",
    "structure": [
      {
        "k": "cameras",
        "v": "カメラのインターフェースとパラメータ"
      },
      {
        "k": "labels",
        "v": "モデル学習に使うラベル付きデータ"
      },
      {
        "k": "models",
        "v": "ランタイムモデル"
      },
      {
        "k": "robots",
        "v": "ロボットのインターフェースとパラメータ"
      },
      {
        "k": "videos",
        "v": "学習用に収集したデータ"
      }
    ],
    "verificationEyebrow": "セクション02 · パート2/2",
    "verificationTitle": "ソフトウェアの動作確認",
    "verificationSubtitle": "2つの確認を行います。まず付属の録画データで、次にお手元のカメラで確認します。",
    "tabs": [
      {
        "id": "recorded",
        "name": "録画済みUSBデータ",
        "intro": "インストール自体を確認します。付属のファイルのみを使用します。",
        "steps": [
          {
            "body": "実行ファイルをダブルクリックしてソフトウェアを起動します。CPUでは読み込みに時間がかかります。",
            "path": "C:\\RobotAI\\SW\\Pose6D-XXXX-cpu.exe",
            "shot": "ui-main-window"
          },
          {
            "body": "作業プロジェクトディレクトリとして usb_test を選択します。",
            "menu": [
              "Project",
              "Select Object Directory"
            ],
            "shot": "ui-select-folder"
          },
          {
            "body": "ウィンドウは白いままで「Config is OK」と表示されます。",
            "menu": [
              "Project",
              "Check Config File"
            ],
            "shot": "ui-config-ok"
          },
          {
            "body": "usb_test の videos ディレクトリにある mp4 ファイルを選びます。USBの動画ウィンドウが開きます。",
            "menu": [
              "Detect",
              "Run Video from File"
            ],
            "path": "C:\\RobotAI\\Parts\\usb_test\\videos",
            "shot": "ui-video-file-dialog"
          },
          {
            "body": "q キーで停止します。動画がスムーズに再生されれば、インストールは成功です。",
            "result": true,
            "shot": "ui-live-usb"
          }
        ]
      },
      {
        "id": "own",
        "name": "お手元のUSBカメラ",
        "intro": "ノートPCのカメラまたはUSBカメラでUSB物体を検出します。モデルはお客様のカメラや照明を学習していないため、結果の信頼性は下がります。背景の影響を抑えるため、物体の後ろに白い紙を置いてください。",
        "steps": [
          {
            "body": "ソフトウェアを起動し、メインウィンドウが表示されるまで待ちます。",
            "path": "C:\\RobotAI\\SW\\Pose6D-XXXX-cpu.exe"
          },
          {
            "body": "作業プロジェクトディレクトリとして usb_test を選択します。",
            "menu": [
              "Project",
              "Select Object Directory"
            ]
          },
          {
            "body": "「Config is OK」というメッセージが表示される必要があります。",
            "menu": [
              "Project",
              "Check Config File"
            ]
          },
          {
            "body": "お使いのコンピュータに応じて Webcam 0 または 1 を選択します。",
            "menu": [
              "Camera",
              "Select from List"
            ],
            "shot": "ui-camera-list"
          },
          {
            "body": "カメラが有効になります。",
            "menu": [
              "Camera",
              "Connect"
            ]
          },
          {
            "body": "320×240 を選択します。カメラが対応していない場合は別の解像度を選ぶか、「Custom」に解像度を入力します。320×240 以外の解像度では検出の信頼性が下がります。",
            "menu": [
              "Camera",
              "Configure",
              "Resolution"
            ],
            "shot": "ui-resolution-list"
          },
          {
            "body": "小さなライブウィンドウが表示されます。物体の後ろに白い紙を置いたままにしてください。",
            "menu": [
              "Detect",
              "Run Video from Camera"
            ],
            "shot": "ui-live-camera"
          },
          {
            "body": "q キーで停止します。",
            "result": true
          }
        ]
      }
    ],
    "dialogLabel": "PROJECT · SELECT OBJECT DIRECTORY",
    "dialogCaption": "usb_test プロジェクトディレクトリの選択。"
  },
  "downloads": {
    "eyebrow": "ファイル",
    "title": "資料",
    "subtitle": "ここで開くか、ダウンロードできます — すべてこのサイトから提供されます。",
    "items": [
      {
        "id": "checkerboard",
        "name": "チェッカーボード キャリブレーションパターン",
        "note": "100%の倍率で印刷（用紙に合わせて縮小しない）"
      }
    ],
    "open": "開く",
    "close": "閉じる",
    "download": "ダウンロード"
  },
  "nav": [
    {
      "id": "overview",
      "label": "概要"
    },
    {
      "id": "main-steps",
      "label": "主な手順"
    },
    {
      "id": "video",
      "label": "ビデオガイド"
    },
    {
      "id": "get-software",
      "label": "01 — ソフトウェアを入手する"
    },
    {
      "id": "installation",
      "label": "02 — インストール"
    },
    {
      "id": "verification",
      "label": "動作確認",
      "sub": true
    },
    {
      "id": "optics",
      "label": "03 — カメラと光学系"
    },
    {
      "id": "scanning",
      "label": "04 — 物体スキャン"
    },
    {
      "id": "calibration",
      "label": "05 — カメラキャリブレーション"
    },
    {
      "id": "measurements",
      "label": "06 — 物体の測定"
    },
    {
      "id": "upload-data",
      "label": "07 — データのアップロード"
    },
    {
      "id": "model",
      "label": "08 — お客様のモデル"
    },
    {
      "id": "test-detection",
      "label": "09 — 検出テスト"
    },
    {
      "id": "robot-calibration",
      "label": "10 — カメラ–ロボット キャリブレーション"
    },
    {
      "id": "communication",
      "label": "11 — ロボット通信"
    },
    {
      "id": "activation",
      "label": "ライセンス認証"
    },
    {
      "id": "downloads",
      "label": "資料"
    }
  ],
  "help": {
    "title": "お困りですか？",
    "body": "ステップ番号とスクリーンショットをお送りください — 変更すべき設定を具体的にお答えします。",
    "cta": "RobotAIに問い合わせる"
  }
};
