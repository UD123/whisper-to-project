import type { GuideSection } from "./guide-sections";

export const guideSectionsJa: GuideSection[] = [
  {
    "id": "optics",
    "n": "03",
    "title": "カメラと光学系のセットアップ",
    "summary": "部品が画像内で十分な大きさになるよう、カメラ、光学系、作業距離を選びます。",
    "blocks": [
      {
        "t": "note",
        "label": "最も重要なルール",
        "text": "マニュアルには2つの数値が示されています。一般ルール — 物体は少なくとも 250 × 250 ピクセルを占めること（セクション02）。POC向けの目安 — 約 1280 × 720 の画像で少なくとも 200 × 200 ピクセル、つまり視野のおよそ3分の1から4分の1。カメラ、光学系、作業距離はすべてここから決まります。"
      },
      {
        "t": "shot",
        "key": "setup-fov-diagram",
        "label": "セットアップ · 作業距離と視野",
        "caption": "作業距離、フォーカス、ピクセル単位の物体サイズが視野を決めます。"
      },
      {
        "t": "p",
        "text": "カメラをビジョンコンピュータに接続します。Pose6Dは次のカメラタイプに対応しています。"
      },
      {
        "t": "table",
        "head": [
          "#",
          "カメラ",
          "対応状況"
        ],
        "rows": [
          [
            "1",
            "WebCam 0（ノートPC内蔵）、WebCam 1 / WebCam 2（USB）",
            "基本的なUSBカメラ機能。WebCam 2 は RealSense のRGBストリームに使用します。"
          ],
          [
            "2",
            "IDS — uEye",
            "対応。IDS US1007 および IDS 3270 で動作確認済み。"
          ],
          [
            "3",
            "Basler — GigE",
            "対応。"
          ],
          [
            "4",
            "Ethernet／ストリーミング",
            "対応。"
          ],
          [
            "5",
            "RealSense — RGB",
            "対応。"
          ],
          [
            "6",
            "IPカメラ",
            "対応 — 画像をネットワーク経由で送信します。"
          ],
          [
            "7",
            "Allied Vision",
            "対応。"
          ],
          [
            "8",
            "その他の規格",
            "ご相談ください。"
          ]
        ]
      },
      {
        "t": "note",
        "label": "重要",
        "text": "カメラのオートフォーカスとオートズームは必ずオフにしてください。"
      },
      {
        "t": "h",
        "text": "USBウェブカメラの接続"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Camera",
              "Select from List"
            ],
            "body": "Webcam 0 または 1 をダブルクリックして選択します。赤い X か、選択項目のダブルクリックでウィンドウを閉じます。"
          },
          {
            "menu": [
              "Camera",
              "Connect"
            ],
            "body": "選択したカメラに接続します。"
          },
          {
            "menu": [
              "Camera",
              "Configure",
              "Configure Resolution"
            ],
            "body": "リストから解像度を選ぶか、任意の値を入力します — 例：320列 (X)、240行 (Y)。"
          },
          {
            "menu": [
              "Camera",
              "Configure",
              "Resolution",
              "Custom"
            ],
            "body": "カスタム解像度を適用します。コンソールに CM: Set Resolution done : 320 x 240 と表示されます。"
          },
          {
            "menu": [
              "Camera",
              "Show Real Time"
            ],
            "body": "ライブウィンドウが開きます — カメラが接続されました。q キーで閉じます。"
          }
        ]
      }
    ]
  },
  {
    "id": "scanning",
    "n": "04",
    "title": "物体スキャンとデータ取得",
    "summary": "部品をさまざまな位置から動画で記録します — これが3Dモデルの元データになります。",
    "blocks": [
      {
        "t": "h",
        "text": "まず新しい物体を作成する"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Project",
              "Set Work Directory"
            ],
            "body": "Pose6Dに部品ディレクトリを指定します。",
            "path": "C:\\RobotAI\\Parts",
            "shot": "ui-set-work-dir"
          },
          {
            "body": "扱う物体の名前をパラメータボックスに入力します — マニュアルの例では「Tube24」です。",
            "shot": "ui-object-name"
          },
          {
            "menu": [
              "Projects",
              "Create New Object"
            ],
            "body": "この名前のフォルダが作成されます。",
            "shot": "ui-create-object"
          },
          {
            "menu": [
              "Projects",
              "Check Config File"
            ],
            "body": "すべてが揃っているか確認します — ウィンドウに「Config is OK」と表示されます。",
            "shot": "ui-object-config-ok"
          },
          {
            "body": "物体フォルダの下に cameras、labels、models、robots、videos の5つのディレクトリが作成されます。labels にサンプルの json ファイルがあることを確認し、お客様の物体に合わせて編集します。",
            "shot": "ui-object-dirs"
          }
        ]
      },
      {
        "t": "h",
        "text": "データの記録"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Camera",
              "Select From List"
            ],
            "body": "使用するカメラを選択します。"
          },
          {
            "menu": [
              "Camera",
              "Connect"
            ],
            "body": "カメラに接続します。"
          },
          {
            "menu": [
              "Camera",
              "Show Real Time"
            ],
            "body": "カメラが動作していることを確認します。q キーで終了します。"
          },
          {
            "menu": [
              "Training",
              "Record Training Video"
            ],
            "body": "a、t、f キーで記録します。MP4ファイルは videos フォルダに保存されます。"
          }
        ]
      },
      {
        "t": "h",
        "text": "単一物体"
      },
      {
        "t": "p",
        "text": "固定カメラ — 静止したカメラの前で部品を動かします。移動カメラ — 静止した部品の周りをカメラが移動します。どちらでも構いません。お客様のセルに合う方法を選んでください。"
      },
      {
        "t": "videos",
        "label": "スキャンの例",
        "items": [
          {
            "name": "物体を動かす — 例1",
            "key": "scan-moving-object-1"
          },
          {
            "name": "物体を動かす — 例2",
            "key": "scan-moving-object-2"
          },
          {
            "name": "物体を動かす — 例3",
            "key": "scan-moving-object-3"
          },
          {
            "name": "カメラを動かす",
            "key": "scan-moving-camera"
          }
        ]
      },
      {
        "t": "h",
        "text": "複数物体 — ビンピッキング／パレタイジング"
      },
      {
        "t": "videos",
        "label": "複数物体の例",
        "items": [
          {
            "name": "パレタイジング用データの準備",
            "key": "scan-palletizing"
          },
          {
            "name": "ビンピッキング — 例1",
            "key": "scan-bin-picking-1"
          },
          {
            "name": "ビンピッキング — 例2",
            "key": "scan-bin-picking-2"
          }
        ]
      }
    ]
  },
  {
    "id": "calibration",
    "n": "05",
    "title": "カメラキャリブレーション",
    "summary": "チェッカーボードパターンを作業距離で保持し、カメラをキャリブレーションします。",
    "blocks": [
      {
        "t": "button",
        "text": "チェッカーボードパターンをダウンロード",
        "url": "/media/checkerboardPattern-2.pdf",
        "download": true
      },
      {
        "t": "note",
        "label": "最重要",
        "text": "パターンは作業距離で保持して動かします。パターンがシーンの半分以上（50〜90%）を占めるようにしてください。"
      },
      {
        "t": "p",
        "text": "物体フォルダを作成済みの状態で、Pose6Dで次の操作を行います。"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Camera",
              "Select From List"
            ],
            "body": "使用するカメラを選択します。"
          },
          {
            "menu": [
              "Camera",
              "Connect"
            ],
            "body": "カメラに接続します。"
          },
          {
            "menu": [
              "Camera",
              "Show Real Time"
            ],
            "body": "ライブ画像を確認します。q キーで終了します。"
          },
          {
            "menu": [
              "Camera",
              "Square Size"
            ],
            "body": "印刷したパターンの1マスのサイズを入力します — コンソールに値が表示され、設定ファイルの square_size フィールドに反映されます。",
            "shot": "ui-square-size"
          },
          {
            "menu": [
              "Camera",
              "Record Video for Calibration"
            ],
            "body": "a、t、f キーを使い、異なる位置で30〜40枚の画像を撮影します — 1枚ずつ撮る場合は a または t を推奨します。ファイルは cameras フォルダに保存されます。"
          }
        ]
      },
      {
        "t": "p",
        "text": "パターンの提示方法は2つあります。スマートフォンの画面に表示するか、印刷して硬く平らな面に貼り付けます。印刷用パターンは下の「資料」セクションにあります。"
      },
      {
        "t": "shot",
        "key": "checkerboard-print",
        "label": "チェッカーボードパターン",
        "caption": "1マスを正確に測定し、Camera → Square Size で入力します。",
        "className": "max-w-sm"
      },
      {
        "t": "download",
        "name": "チェッカーボード キャリブレーションパターン",
        "note": "100%の倍率で印刷（用紙に合わせて縮小しない）",
        "url": "/media/checkerboardPattern-2.pdf",
        "label": "ダウンロード"
      },
      {
        "t": "videos",
        "label": "キャリブレーションの例",
        "items": [
          {
            "name": "スマートフォンに表示したパターン",
            "key": "calib-smartphone"
          }
        ]
      },
      {
        "t": "h",
        "text": "結果"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "記録の最後に（長すぎる場合も）q キーを押すと、キャリブレーション処理が始まります。検出されたコーナーがパターン上に描画されます。",
            "shot": "calibration-screen"
          },
          {
            "body": "カメラはこの解像度に対してキャリブレーションされます。コンソールにキャリブレーションの概要が表示されます。",
            "shot": "calibration-console"
          },
          {
            "menu": [
              "Project",
              "Configuration File"
            ],
            "body": "カメラ内部パラメータのキャリブレーションが完了しました — 値は設定ファイルに書き込まれます（square_size とカメラ行列）。",
            "shot": "config-square-size"
          }
        ]
      }
    ]
  },
  {
    "id": "measurements",
    "n": "06",
    "title": "物体の測定",
    "summary": "モデルを正しいスケールにするため、部品の実寸を提供します。",
    "blocks": [
      {
        "t": "p",
        "text": "RobotAIには部品の実際のサイズが必要です。次のいずれかの方法でご提供ください。"
      },
      {
        "t": "bullets",
        "items": [
          "方法1 — 部品の機械図面を送る。",
          "方法2 — 部品を手で測定し（ノギスまたは定規）、各寸法の測定箇所がわかる写真とともに寸法を送る。"
        ]
      },
      {
        "t": "shots",
        "items": [
          {
            "key": "measure-drawing",
            "label": "方法1 · 図面",
            "caption": "寸法入りの機械図面。"
          },
          {
            "key": "measure-caliper-1",
            "label": "方法2 · ノギス",
            "caption": "手測定、寸法1。"
          },
          {
            "key": "measure-caliper-2",
            "label": "方法2 · ノギス",
            "caption": "手測定、寸法2。"
          }
        ]
      },
      {
        "t": "p",
        "text": "測定値は画像およびキャリブレーションデータと一緒に送ってください — RobotAIがモデルを作成してお返しします。"
      }
    ]
  },
  {
    "id": "upload-data",
    "n": "07",
    "title": "物体データのアップロード",
    "summary": "画像、カメラキャリブレーション、物体サイズを1つにまとめてRobotAIへ送ります。",
    "blocks": [
      {
        "t": "p",
        "text": "スキャン、カメラキャリブレーション、測定が完了したら、物体データ一式をまとめてRobotAIへ送ります。"
      },
      {
        "t": "bullets",
        "items": [
          "さまざまな位置から記録した物体の画像（セクション04）",
          "チェッカーボード手順によるカメラキャリブレーションデータ（セクション05）",
          "物体サイズ情報 — 図面または測定した寸法（セクション06）"
        ]
      },
      {
        "t": "note",
        "label": "特別な形式は不要",
        "text": "共有フォルダのリンクでも zip アーカイブでも構いません。モデル作成を始める前に、内容が揃っているか確認してご連絡します。"
      }
    ]
  },
  {
    "id": "model",
    "n": "08",
    "title": "RobotAIがモデルを作成",
    "summary": "お客様の部品用の検出モデルを学習してお返しします — お客様側でのインストール作業はありません。",
    "blocks": [
      {
        "t": "p",
        "text": "このステップはRobotAI側で行います。アップロードいただいたデータから物体のモデルを作成し、完成したモデルを共有します。"
      },
      {
        "t": "note",
        "label": "ご連絡について",
        "text": "データに不足や不整合がある場合は、作業開始前にご連絡します。下のデモフォームからいつでもチームにお問い合わせいただけます。"
      }
    ]
  },
  {
    "id": "test-detection",
    "n": "09",
    "title": "検出のテスト",
    "summary": "USBテストデータを確認したときと同じ方法でモデルを確認します。",
    "blocks": [
      {
        "t": "p",
        "text": "お客様のモデルのテストは、セクション02のソフトウェア動作確認と同じ手順です — プロジェクトディレクトリを読み込み、録画動画またはライブカメラで検出を実行し、出力された姿勢を確認します。"
      },
      {
        "t": "h",
        "text": "RobotAIから届いたモデルをインストールする"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "モデルの zip アーカイブを部品ディレクトリに置きます。zip の名前は物体名と一致している必要があります。",
            "path": "C:\\RobotAI\\Parts"
          },
          {
            "menu": [
              "Training",
              "Unzip Model Zip File"
            ],
            "body": "モデルを物体フォルダに展開します。"
          }
        ]
      },
      {
        "t": "h",
        "text": "検出を実行する"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Project",
              "Select Object Directory"
            ],
            "body": "物体と、RobotAIが共有したモデルが入ったフォルダを選択します。"
          },
          {
            "menu": [
              "Detect",
              "Run Standalone from File"
            ],
            "body": "物体を記録した動画でテストします。"
          },
          {
            "menu": [
              "Detect",
              "Run Stand Alone with Camera"
            ],
            "body": "次にライブカメラでテストします。q キーで停止します — 姿勢が物体を追従していれば、検出は正常に動作しています。",
            "shot": "ui-detect-values"
          }
        ]
      },
      {
        "t": "note",
        "label": "ライセンスに関する注記",
        "text": "ライセンスがない場合、物体の上には3D軸のみが表示されます。有効なライセンスがあれば、数値の姿勢データ — 並進 Tx、Ty、Tz（mm）と回転 Rx、Ry、Rz（度）— も表示されます。"
      }
    ]
  },
  {
    "id": "robot-calibration",
    "n": "10",
    "title": "カメラ–ロボット キャリブレーション",
    "summary": "ハンドアイキャリブレーション：検出結果をロボットの座標系に変換します。",
    "blocks": [
      {
        "t": "p",
        "text": "チェスボードパターンをロボットの作業領域に固定し、カメラ画像10〜20枚を対応するロボット姿勢とともに記録します。"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Camera",
              "Connect"
            ],
            "body": "カメラに接続します。"
          },
          {
            "menu": [
              "Robot",
              "Camera Robot Parameters"
            ],
            "body": "エディタで camera_robot_calibration.json を開きます。ChessBoardPose に現在のロボットTCP姿勢を、ChessBoardSquareSize に実際のマスのサイズを設定します。"
          },
          {
            "body": "アームをさまざまな位置へ動かし、画像とロボット姿勢の6つの数値 [Tx, Ty, Tz, Rx, Ry, Rz] を記録します — 並進は mm、回転はロボットに応じて度またはラジアンです。"
          },
          {
            "menu": [
              "Robot",
              "Record Image for Calibration"
            ],
            "body": "または a キーを押します。画像には自動的に番号が付き、ロボット姿勢は camera_robot_calibration.json に書き込まれます。パターンがはっきり写っていない画像は手動で削除してください。"
          },
          {
            "menu": [
              "Robot",
              "Select Robot Model"
            ],
            "body": "使用するロボットを選択します。"
          },
          {
            "menu": [
              "Robot",
              "Moving Camera Calibration"
            ],
            "body": "キャリブレーションを実行します。結果は robotai_cfg.yaml に書き込まれます。"
          }
        ]
      },
      {
        "t": "note",
        "label": "回転は小さく保つ",
        "text": "TCPのX、Y、Z軸まわりの回転は ±30° 以内にしてください。Z を変え、次にパターンが画像内に収まるように X と Y を変えます。"
      },
      {
        "t": "p",
        "text": "各視点からパターンの位置が得られます。パターンはロボット座標系では動かないため、6つの数値はすべて一致するはずで、コンソールに表示される標準偏差は小さく（ミリメートルと度で1未満）なければなりません。その後、robotai_cfg.yaml の cam_gripper_transform と cam_robot_transform が更新されていることを確認します。"
      },
      {
        "t": "h",
        "text": "任意の検証"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "チェスボードの4つのコーナー A、B、C、D をロボットのベース座標系で求めます。"
          },
          {
            "body": "ロボットのTCPで各点に触れ、座標を読み取ります。"
          },
          {
            "body": "A、B、C、D をこの順番で、camera_robot_calibration.json の chessBoardCorners フィールドに高精度で書き込みます。"
          }
        ]
      },
      {
        "t": "h",
        "text": "高速移動キャリブレーション（バージョン1761以降）"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "robotai_cfg.yaml で model_name: chess を設定し、十字線を表示します。"
          },
          {
            "body": "上記の手順を繰り返しますが、中心の十字を異なる角度からボード上の同じ点に合わせます。多くの場合、異なる角度の画像4枚で十分です。"
          },
          {
            "menu": [
              "Robot",
              "Moving Camera Calibration"
            ],
            "body": "キャリブレーションを実行し、コンソール出力を確認します。"
          }
        ]
      },
      {
        "t": "h",
        "text": "高精度キャリブレーション"
      },
      {
        "t": "p",
        "text": "より高い精度が必要な場合は、決まった位置でパターンを撮影してPose6Dが示す姿勢を記録し、次にロボットを手動で目標点まで動かして、ティーチペンダントの座標を記録します。パターンの向きを変えて4〜6回繰り返し、その組を camera_robot_calibration.json の errorInfo フィールドに書き込みます。"
      },
      {
        "t": "steps",
        "items": [
          {
            "menu": [
              "Robot",
              "Precise Camera Gripper Calibration"
            ],
            "body": "実行後、robotai_cfg.yaml の cam_gripper_precise に値が入っており、ゼロが含まれていないことを確認します。"
          }
        ]
      }
    ]
  },
  {
    "id": "communication",
    "n": "11",
    "title": "ロボット通信",
    "summary": "Pose6DはTCPサーバーとして動作します。ロボットが姿勢を要求すると、6つの数値が返されます。",
    "blocks": [
      {
        "t": "bullets",
        "items": [
          "Windows 10/11にインストールされたPose6D。",
          "ロボットコントローラとのEthernet接続。",
          "ポート 8480（または 5555、任意のポート）をWindowsファイアウォールで許可。"
        ]
      },
      {
        "t": "h",
        "text": "ローカルで接続をテストする"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "Pose6D-XXXX.exe を起動し、物体を選択します。"
          },
          {
            "menu": [
              "Camera",
              "Select from List"
            ],
            "body": "カメラを選択します。"
          },
          {
            "menu": [
              "Camera",
              "Connect"
            ],
            "body": "カメラに接続します。"
          },
          {
            "menu": [
              "Robot",
              "Select Robot Model"
            ],
            "body": "ロボットの種類を選択します。"
          },
          {
            "menu": [
              "Robot",
              "Configure Connection"
            ],
            "body": "先にコマンドラインへ 127.0.0.1:8480 と入力してから、このコマンドを実行します。"
          },
          {
            "menu": [
              "Robot",
              "Select Comm Protocol"
            ],
            "body": "リスト内の <,mId,Name,Pose,Q,> をダブルクリックします。"
          },
          {
            "menu": [
              "Detect",
              "Run TCP Server with Camera"
            ],
            "body": "TCPサーバーを起動し、カメラ出力を表示します。チェスパターン検出を有効にするには、物体の robotai_cfg.yaml で net_level: 1254 を設定します。"
          },
          {
            "body": "Hercules TCPクライアントを起動し、127.0.0.1 のポート 8480 に接続して要求メッセージを送信し、応答を確認します。何も検出されない場合、返される姿勢はすべてゼロです。"
          }
        ]
      },
      {
        "t": "note",
        "label": "Hercules の注意点",
        "text": "Hercules クライアントでは最初の同期文字を2回送る必要があります — プロトコル自体は < 1つで足りますが、<<,1,1,0,0,0,0,0,0,1,> と送信してください。"
      },
      {
        "t": "h",
        "text": "メッセージ形式 <,mId,Name,Pose,Q,>"
      },
      {
        "t": "table",
        "head": [
          "値",
          "型",
          "説明"
        ],
        "rows": [
          [
            "<",
            "Sync",
            "メッセージ開始"
          ],
          [
            "1",
            "Int",
            "メッセージID"
          ],
          [
            "1",
            "String",
            "要求する物体のID／名前"
          ],
          [
            "Pose",
            "Array",
            "ロボット姿勢、float 6個 Tx, Ty, Tz [mm], Rx, Ry, Rz [deg] — またはゼロ"
          ],
          [
            "Qual",
            "Float",
            "要求ではダミー値"
          ],
          [
            ">",
            "Sync",
            "メッセージ終了"
          ]
        ]
      },
      {
        "t": "code",
        "label": "要求",
        "lines": [
          "<,1,1,0,0,0,0,0,0,1,>"
        ]
      },
      {
        "t": "table",
        "head": [
          "値",
          "型",
          "説明"
        ],
        "rows": [
          [
            "<",
            "Sync",
            "メッセージ開始"
          ],
          [
            "2",
            "Int",
            "メッセージID"
          ],
          [
            "1",
            "String",
            "物体のID／名前"
          ],
          [
            "Pose",
            "Array",
            "float 6個：Tx, Ty, Tz [mm], Rx, Ry, Rz [deg]"
          ],
          [
            "Qual",
            "Float",
            "検出品質、0〜1"
          ],
          [
            ">",
            "Sync",
            "メッセージ終了"
          ]
        ]
      },
      {
        "t": "code",
        "label": "応答",
        "lines": [
          "<,2,1,79.743313,28.696728,-85.868947,-175.437383,-67.447617,32.168495,0.8,>"
        ]
      },
      {
        "t": "h",
        "text": "ヘッダー形式 ]N>"
      },
      {
        "t": "table",
        "head": [
          "値",
          "型",
          "説明"
        ],
        "rows": [
          [
            "]",
            "Sync",
            "ヘッダー開始"
          ],
          [
            "N",
            "Int",
            "メッセージの文字数（ヘッダーを除く）"
          ],
          [
            ">",
            "Sync",
            "ヘッダー終了"
          ],
          [
            "2",
            "Int",
            "メッセージID"
          ],
          [
            "Id",
            "Int",
            "物体ID"
          ],
          [
            "Pose",
            "Array",
            "float 6個：Tx, Ty, Tz [mm], Rx, Ry, Rz [deg]"
          ],
          [
            "Qual",
            "Float",
            "検出品質、0〜1"
          ]
        ]
      },
      {
        "t": "code",
        "label": "ヘッダー付きの応答",
        "lines": [
          "]76>2,0,79.743313,28.696728,-85.868947,-175.437383,-67.447617,32.168495,0.000000"
        ]
      },
      {
        "t": "h",
        "text": "IPアドレスとポートの変更"
      },
      {
        "t": "p",
        "text": "Pose6D_XXXX.exe と同じ場所にある pose6d_session.yaml を開き、既定値を変更します："
      },
      {
        "t": "code",
        "label": "pose6d_session.yaml",
        "lines": [
          "robot_client_host: 192.168.1.100   # IP of your robot / client",
          "robot_server_host: 192.168.1.10    # IP of the PC running Pose6D",
          "robot_server_port: 8480"
        ]
      },
      {
        "t": "note",
        "label": "重要",
        "text": "Windowsファイアウォールがこの設定を許可していることを確認してください — Pose6D_XXXX.exe を許可されたアプリの一覧に追加します。"
      }
    ]
  },
  {
    "id": "activation",
    "n": "A",
    "title": "ライセンス認証とライセンスの種類",
    "summary": "認証の仕組みと、ライセンスで利用できるようになる機能。",
    "blocks": [
      {
        "t": "p",
        "text": "Pose6Dの起動時、メインウィンドウに「Requires Activation」と表示されることがあります。ライセンスがなくてもソフトウェアは動作しますが、検出した物体の上に3D軸が表示されるだけで、数値の姿勢データは表示されません。"
      },
      {
        "t": "shot",
        "key": "ui-requires-activation",
        "label": "POSE6D · REQUIRES ACTIVATION",
        "caption": "起動直後、認証前のメインウィンドウ。"
      },
      {
        "t": "steps",
        "items": [
          {
            "body": "C:\\RobotAI\\SW から Pose6D を一度起動します。同じディレクトリにライセンス要求ファイル pose6d_license.chk が作成されます。",
            "path": "C:\\RobotAI\\SW\\pose6d_license.chk"
          },
          {
            "body": "pose6d_license.chk を会社名とともにRobotAIへ送ります。"
          },
          {
            "body": "RobotAIが、特定のマシン、期間、機能セットでソフトウェアを有効にするライセンスファイルを返送します。"
          }
        ]
      },
      {
        "t": "note",
        "label": "ライセンスによる違い",
        "text": "ライセンスの種類により、ロボットとの接続や表示されるデータが変わります。有効なライセンスがあれば、ライブ検出ウィンドウに完全な姿勢 — Tx、Ty、Tz（mm）と Rx、Ry、Rz（度）— が表示されます。"
      },
      {
        "t": "shot",
        "key": "ui-detect-values",
        "label": "ライブ検出 · ライセンスあり",
        "caption": "USBテスト物体の上に表示された数値の姿勢データ。"
      }
    ]
  }
];
