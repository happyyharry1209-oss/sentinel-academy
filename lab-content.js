// Fictional source data, editing tasks, and cryptographic fixtures for the hands-on labs.
const ACADEMY_LABS = {
  "phishing": {
    "mode": "editor",
    "format": "json",
    "filename": "triage-report.json",
    "source": "Message-ID: LAB-204\nFrom: IT Help Desk <notices@accounts-help.example>\nOfficial sender domain: school.example\nLink target: https://signin-check.example/review\nApproved sign-in host: login.school.example\nDisposition for impersonation: quarantine",
    "expected": {
      "messageId": "LAB-204",
      "senderDomain": "accounts-help.example",
      "destinationHost": "signin-check.example",
      "action": "quarantine"
    },
    "goal": {
      "zh-Hant": "審查模擬郵件，把寄件網域、連結主機及處理動作寫入 JSON 通報。保留原有欄位。",
      "zh-Hans": "审查模拟邮件，将发件域名、链接主机和处理操作写入 JSON 报告。保留原有字段。",
      "en": "Inspect the sample email. Record the sender domain, link host, and disposition in the JSON report. Keep the existing fields.",
      "ja": "模擬メールを調べ、送信元ドメイン、リンク先ホスト、対応を JSON に記録します。既存の項目を残してください。",
      "es": "Inspecciona el correo de ejemplo. Registra el dominio del remitente, el host del enlace y la acción en el informe JSON. Conserva los campos."
    },
    "starter": "{\n  \"messageId\": \"LAB-204\",\n  \"senderDomain\": \"\",\n  \"destinationHost\": \"\",\n  \"action\": \"\"\n}"
  },
  "unusual-sign-in": {
    "mode": "editor",
    "format": "json",
    "filename": "incident-record.json",
    "source": "03:09Z  E104  kian  failed-password\n03:14Z  E108  mei   sign-in-success\n03:18Z  E113  mei   unexpected-verification-report\n03:20Z  E117  mei   scheduled-backup-notice\nRunbook: link the successful sign-in and the user's report; queue=security-review",
    "expected": {
      "account": "mei",
      "evidenceIds": [
        "E108",
        "E113"
      ],
      "queue": "security-review"
    },
    "goal": {
      "zh-Hant": "把可疑登入和使用者回報連成同一份事件紀錄。填入帳戶、按時間排列的兩個事件 ID 和應變佇列。",
      "zh-Hans": "将可疑登录和用户报告关联为一份事件记录。填入账户、按时间排列的两个事件 ID 和响应队列。",
      "en": "Link the suspicious sign-in to the user report. Fill in the account, the two event IDs in time order, and the response queue.",
      "ja": "不審なログインと利用者の通報を一つの記録にまとめます。アカウント、時刻順のイベント ID 二つ、対応キューを入力します。",
      "es": "Vincula el acceso sospechoso con el informe de la persona usuaria. Introduce la cuenta, los dos eventos en orden temporal y la cola de respuesta."
    },
    "starter": "{\n  \"account\": \"\",\n  \"evidenceIds\": [],\n  \"queue\": \"\"\n}"
  },
  "incident-timeline": {
    "mode": "editor",
    "format": "csv",
    "filename": "timeline-utc.csv",
    "source": "event_id,local_timestamp,event\nHK-1,2026-10-12T16:02:00+08:00,export\nJP-1,2026-10-12T17:00:00+09:00,sign-in\nHK-2,2026-10-12T16:05:00+08:00,review",
    "expected": [
      [
        "event_id",
        "utc_timestamp"
      ],
      [
        "JP-1",
        "2026-10-12T08:00:00Z"
      ],
      [
        "HK-1",
        "2026-10-12T08:02:00Z"
      ],
      [
        "HK-2",
        "2026-10-12T08:05:00Z"
      ]
    ],
    "goal": {
      "zh-Hant": "將三筆事件換算為 UTC，再由早至晚寫入 CSV。每列使用事件 ID 和完整 ISO 時間，以 Z 結尾。",
      "zh-Hans": "将三条事件转换为 UTC，再按时间从早到晚写入 CSV。每行使用事件 ID 和完整 ISO 时间，以 Z 结尾。",
      "en": "Convert all three events to UTC and put them in chronological order. Write each event ID and full ISO timestamp ending in Z.",
      "ja": "三つのイベントを UTC に換算し、時刻順に CSV へ記入します。各行にイベント ID と Z で終わる完全な ISO 時刻を入力します。",
      "es": "Convierte los tres eventos a UTC y  ordénalos cronológicamente en el CSV. Escribe el ID de evento y una fecha ISO completa que termine en Z."
    },
    "starter": "event_id,utc_timestamp\n"
  },
  "network-dns-cache": {
    "mode": "editor",
    "format": "dns",
    "filename": "portal.zone",
    "source": "; authoritative zone excerpt\nportal.example. 300 IN A 192.0.2.18\n; change ticket\nnew address: 192.0.2.42\nmigration TTL: 60 seconds\n; existing cache entries expire on their original TTL",
    "expected": [
      "portal.example",
      "60",
      "IN",
      "A",
      "192.0.2.42"
    ],
    "goal": {
      "zh-Hant": "按變更單修改權威 DNS 的 A 紀錄。提交一行 zone file 紀錄，保留主機名和類型，更新 TTL 及 IP。",
      "zh-Hans": "按变更单修改权威 DNS 的 A 记录。提交一行 zone file 记录，保留主机名和类型，更新 TTL 及 IP。",
      "en": "Edit the authoritative A record using the change ticket. Submit one zone-file record with the same hostname and type and the new TTL and IP.",
      "ja": "変更票に沿って権威 DNS の A レコードを編集します。ホスト名と種類を維持し、TTL と IP を更新したゾーンファイルの１行を提出してください。",
      "es": "Edita el registro A autoritativo según la orden de cambio. Envía una línea de zona con el mismo nombre y tipo, y el nuevo TTL e IP."
    },
    "starter": "portal.example. 300 IN A 192.0.2.18"
  },
  "network-tls-name": {
    "mode": "editor",
    "format": "json",
    "filename": "tls-deployment.json",
    "source": "requested hostname: portal.example\ncert-r1: SAN=reports.example   status=valid\ncert-p4: SAN=portal.example    status=expired\ncert-p5: SAN=portal.example    status=valid\nactive deployment: portal.example → cert-r1",
    "expected": {
      "host": "portal.example",
      "certificateId": "cert-p5"
    },
    "goal": {
      "zh-Hant": "修訂 TLS 部署設定。維持服務主機名，換上 SAN 相符而且仍有效的憑證 ID。",
      "zh-Hans": "修订 TLS 部署设置。保留服务主机名，换上 SAN 匹配且仍有效的证书 ID。",
      "en": "Repair the TLS deployment manifest. Keep the service hostname and attach an unexpired certificate whose SAN matches it.",
      "ja": "TLS のデプロイ設定を修正します。ホスト名を維持し、SAN が一致する有効な証明書を指定します。",
      "es": "Corrige el manifiesto TLS. Mantén el nombre del servicio y asigna un certificado vigente cuyo SAN coincida."
    },
    "starter": "{\n  \"host\": \"portal.example\",\n  \"certificateId\": \"cert-r1\"\n}"
  },
  "web-session-review": {
    "mode": "editor",
    "format": "cookie",
    "filename": "session-header.txt",
    "source": "Response template: Set-Cookie: sid=DEMO; Path=/; Secure; SameSite=Lax\nPolicy: keep the cookie name, value, path, Secure and SameSite=Lax. Add the browser attribute that prevents ordinary page scripts from reading it.",
    "expected": {
      "cookie": "sid=DEMO",
      "path": "/",
      "secure": true,
      "samesite": "lax",
      "httponly": true
    },
    "goal": {
      "zh-Hant": "改寫整行 Set-Cookie 回應標頭，限制前端腳本讀取登入 Cookie，並保留已有設定。",
      "zh-Hans": "改写整行 Set-Cookie 响应标头，限制前端脚本读取登录 Cookie，并保留已有设置。",
      "en": "Edit the full Set-Cookie response header so ordinary page scripts cannot read the session cookie. Preserve the existing settings.",
      "ja": "Set-Cookie 応答ヘッダー全体を編集し、既存の設定を維持したままページスクリプトからの読み取りを制限してください。",
      "es": "Edita todo el encabezado de respuesta Set-Cookie para limitar la lectura desde scripts. Conserva la configuración existente."
    },
    "starter": "Set-Cookie: sid=DEMO; Path=/; Secure; SameSite=Lax"
  },
  "web-authz-review": {
    "mode": "editor",
    "format": "json",
    "filename": "document-acl.json",
    "accessTests": [
      { "method": "GET", "role": "finance-reviewer", "allowed": true },
      { "method": "GET", "role": "support-viewer", "allowed": false },
      { "method": "GET", "role": "signed-out", "allowed": false },
      { "method": "PUT", "role": "finance-reviewer", "allowed": false },
      { "method": "PUT", "role": "support-viewer", "allowed": false },
      { "method": "PUT", "role": "signed-out", "allowed": false }
    ],
    "source": "Document: budget-draft\nOwner rule: only finance-reviewers may read drafts; writes disabled.\nRole                 GET expected      PUT expected\nfinance-reviewer     allow             deny\nsupport-viewer       deny              deny\nsigned-out           deny              deny",
    "expected": {
      "resource": "budget-draft",
      "readRoles": [
        "finance-reviewer"
      ],
      "writeRoles": []
    },
    "goal": {
      "zh-Hant": "修訂文件伺服器政策。用測試矩陣核對誰可讀取及寫入，並提交更新後的 JSON。",
      "zh-Hans": "修订文档服务器策略。用测试矩阵核对谁可以读写，再提交更新后的 JSON。",
      "en": "Repair the document’s server-side policy. Use the test matrix to check who can read and write, then submit the updated JSON.",
      "ja": "文書のサーバー側ポリシーを修正します。表で読み取り・書き込み権限を確認し、更新した JSON を提出してください。",
      "es": "Corrige la política del servidor. Usa la matriz para comprobar quién puede leer o escribir y entrega el JSON actualizado."
    },
    "starter": "{\n  \"resource\": \"budget-draft\",\n  \"readRoles\": [\n    \"finance-reviewer\",\n    \"support-viewer\"\n  ],\n  \"writeRoles\": []\n}"
  },
  "forensics-evidence-handling": {
    "mode": "editor",
    "format": "json",
    "filename": "chain-of-custody.json",
    "source": "Source export: audit-export.csv\nCollected: 2026-10-12T09:14:00Z\nCustodian: analyst-a\nPreserve the export and log its SHA-256 before analysis.",
    "expected": {
      "original": "audit-export.csv",
      "workingCopy": "audit-working.csv",
      "collectedAt": "2026-10-12T09:14:00Z",
      "custodian": "analyst-a",
      "sha256": "1b33a348d39b9347a62c81ebb865f230ea9921d9dd154389e5a8e0599f340195"
    },
    "goal": {
      "zh-Hant": "用檔案工具建立工作副本，計算原始匯出的 SHA-256，再把副本檔名、時間、保管者和雜湊填入交接紀錄。",
      "zh-Hans": "用文件工具建立工作副本，计算原始导出的 SHA-256，再将副本文件名、时间、保管人和哈希填入交接记录。",
      "en": "Use the file tool to make a working copy and calculate SHA-256 for the original export. Record the copy name, timestamp, custodian, and hash.",
      "ja": "ファイルツールで作業用コピーを作成し、元のエクスポートの SHA-256 を計算します。コピー名、時刻、保管者、ハッシュを記録してください。",
      "es": "Crea una copia de trabajo y calcula el SHA-256 del original con la herramienta de archivos. Registra el nombre de la copia, la hora, el responsable y el hash."
    },
    "starter": "{\n  \"original\": \"audit-export.csv\",\n  \"workingCopy\": \"\",\n  \"collectedAt\": \"\",\n  \"custodian\": \"\",\n  \"sha256\": \"\"\n}",
    "workingFile": {
      "sourceName": "audit-export.csv",
      "name": "audit-working.csv",
      "data": "09:01Z,sign-in,ana\n09:03Z,download,ana\n"
    }
  },
  "forensics-session-evidence": {
    "mode": "editor",
    "format": "csv",
    "filename": "session-report.csv",
    "source": "event_id,timestamp,action,user,session\nE201,09:01Z,sign-in,ana,S17\nE202,09:02Z,download,ana,S22\nE203,09:03Z,download,ana,S17\nE204,09:04Z,download,lee,S19\nE205,09:07Z,download,ana,S17",
    "expected": [
      [
        "event_id",
        "session"
      ],
      [
        "E203",
        "S17"
      ],
      [
        "E205",
        "S17"
      ]
    ],
    "goal": {
      "zh-Hant": "比對登入事件 E201 的帳戶和工作階段。按時間匯出符合兩個條件的下載事件，CSV 只保留事件 ID 和工作階段。",
      "zh-Hans": "比对登录事件 E201 的账户和会话。按时间导出满足两个条件的下载事件，CSV 只保留事件 ID 和会话。",
      "en": "Match the account and session from sign-in E201. Export only the matching downloads in time order, with event ID and session in the CSV.",
      "ja": "ログイン E201 のアカウントとセッションの両方に一致するダウンロードを時刻順に抽出し、イベント ID とセッションを CSV に書き出します。",
      "es": "Cruza la cuenta y la sesión del acceso E201. Exporta solo las descargas que coincidan, en orden temporal, con ID de evento y sesión."
    },
    "starter": "event_id,session\n"
  },
  "identity-temporary-review": {
    "mode": "editor",
    "format": "json",
    "filename": "audit-grant.json",
    "source": "Ticket A-42\nRequestor: auditor-42\nFolders: audit-q3, audit-q4\nAllowed operation: read\nStart: 2026-10-12 09:00 UTC\nApproved duration: 48 hours",
    "expected": {
      "subject": "auditor-42",
      "resources": [
        "audit-q3",
        "audit-q4"
      ],
      "permission": "read",
      "expiresAt": "2026-10-14T09:00:00Z"
    },
    "goal": {
      "zh-Hant": "根據工單建立授權設定。只授予對指定資料夾的讀取權；用 UTC ISO 時間填寫到期時間。資料夾依工單順序列出。",
      "zh-Hans": "根据工单创建授权设置。只授予对指定文件夹的读取权，用 UTC ISO 时间填写到期时间，文件夹按工单顺序列出。",
      "en": "Build the grant from the ticket. Allow reads only for the requested folders, list them in ticket order, and give the expiry as an ISO UTC timestamp.",
      "ja": "チケットに従って権限を作成します。指定フォルダーの読み取りだけを認め、記載順に並べ、有効期限を ISO UTC で入力してください。",
      "es": "Construye el permiso según la solicitud. Autoriza solo la lectura de las carpetas indicadas, en el orden indicado, y fija la caducidad en formato ISO UTC."
    },
    "starter": "{\n  \"subject\": \"auditor-42\",\n  \"resources\": [],\n  \"permission\": \"\",\n  \"expiresAt\": \"\"\n}"
  },
  "identity-offboarding-audit": {
    "mode": "editor",
    "format": "csv",
    "filename": "reviewed-access.csv",
    "source": "user,resource,permission\nana,payroll-review,edit\nana,support-queue,read\nlee,payroll-review,edit\nChange record: ana moved from finance to support; payroll access must be removed from ana only.",
    "expected": [
      [
        "user",
        "resource",
        "permission"
      ],
      [
        "ana",
        "support-queue",
        "read"
      ],
      [
        "lee",
        "payroll-review",
        "edit"
      ]
    ],
    "goal": {
      "zh-Hant": "按轉職紀錄撤銷多餘的直接授權。刪除不再適用的一列，其餘權限和列順序維持原樣。",
      "zh-Hans": "按转岗记录撤销多余的直接授权。删除不再适用的一行，其余权限及行顺序保持不变。",
      "en": "Apply the role change to the access export. Remove the obsolete direct grant and preserve the other grants and row order.",
      "ja": "異動記録をアクセス一覧に反映します。不要な直接付与の行だけを削除し、他の権限と行の順序を維持してください。",
      "es": "Aplica el cambio de puesto al registro de acceso. Elimina la concesión directa obsoleta y conserva los demás permisos y el orden."
    },
    "starter": "user,resource,permission\nana,payroll-review,edit\nana,support-queue,read\nlee,payroll-review,edit"
  },
  "ai-check-source": {
    "mode": "editor",
    "format": "json",
    "filename": "verification-report.json",
    "source": "AI claim: auto-delete is on by default in version 4.2.\n[docs-4.2] Default auto-delete.enabled: false\n[local-config] Installed version: 4.2; auto-delete.enabled: true\n[docs-3.9] Default auto-delete.enabled: true",
    "expected": {
      "version": "4.2",
      "defaultEnabled": false,
      "actualEnabled": true,
      "sourceId": "docs-4.2"
    },
    "goal": {
      "zh-Hant": "用版本相符的文件和實際設定匯出檔核對 AI 說法。在 JSON 填入預設值、實際值和支持預設值的文件 ID。",
      "zh-Hans": "用版本匹配的文档和实际设置导出文件核实 AI 的说法。在 JSON 填入默认值、实际值和支持默认值的文档 ID。",
      "en": "Verify the AI claim against the matching documentation and the device export. Record the default, actual value, and documentation ID in JSON.",
      "ja": "該当バージョンの資料と端末の設定で AI の主張を確認します。既定値、実際の値、既定値の出典 ID を JSON に記入します。",
      "es": "Verifica la afirmación con la documentación de la versión y la configuración exportada. Registra el valor predeterminado, el valor real y el ID de la documentación."
    },
    "starter": "{\n  \"version\": \"4.2\",\n  \"defaultEnabled\": null,\n  \"actualEnabled\": null,\n  \"sourceId\": \"\"\n}"
  },
  "ai-minimize-log-fields": {
    "mode": "editor",
    "format": "csv",
    "filename": "hourly-failures.csv",
    "source": "timestamp_utc,status,email,session_token\n09:01,fail,ana@school.example,FIXTURE-A\n09:15,ok,lee@school.example,FIXTURE-B\n09:26,fail,mei@school.example,FIXTURE-C\n10:03,ok,ana@school.example,FIXTURE-D\n10:12,fail,ana@school.example,FIXTURE-E",
    "expected": [
      [
        "hour_utc",
        "failures"
      ],
      [
        "09:00",
        "2"
      ],
      [
        "10:00",
        "1"
      ]
    ],
    "goal": {
      "zh-Hant": "按 UTC 小時彙總失敗登入。按時序寫入 CSV，每列只保留該小時的起始時間（HH:00）及失敗次數。",
      "zh-Hans": "按 UTC 小时汇总登录失败。按时序写入 CSV，每行只保留该小时的起始时间（HH:00）及失败次数。",
      "en": "Aggregate failed sign-ins by UTC hour. In chronological order, output only the hour start (HH:00) and failure count in the CSV.",
      "ja": "ログイン失敗を UTC の１時間単位で集計します。各行に時の始まり（HH:00）と失敗件数だけを時刻順で出力します。",
      "es": "Agrupa los accesos fallidos por hora UTC. En orden cronológico, escribe solo el inicio de la hora (HH:00) y el número de fallos en el CSV."
    },
    "starter": "hour_utc,failures\n"
  },
  "verify-download": {
    "mode": "hash",
    "fileSamples": {
      "release-a.txt": "Sentinel Academy\nRelease: 4.2\nApproved: yes\n",
      "release-b.txt": "Sentinel Academy\nRelease: 4.2\nApproved: no\n"
    },
    "source": "Publisher manifest · SHA-256\n54dbb38be680fa2b486c0ff98b052ee4fab269868327403a666dfea0642a64aa",
    "verified": "54dbb38be680fa2b486c0ff98b052ee4fab269868327403a666dfea0642a64aa",
    "comparison": "f02a25e088877fb7e29c474762986439edb8fcd034bae2b5eed0a28e39b98741",
    "goal": {
      "zh-Hant": "從兩個候選檔案各載入一次，計算實際 SHA-256 並和發行摘要比對，找出內容被改動的一份。",
      "zh-Hans": "分别载入两个候选文件，计算实际 SHA-256 并与发布摘要比对，找出被改动的一份。",
      "en": "Load each candidate file, compute its actual SHA-256, and compare it with the publisher’s digest to find the changed file.",
      "ja": "候補ファイルを両方読み込み、実際の SHA-256 を計算して公開値と照合し、変更がある方を見つけます。",
      "es": "Carga ambos archivos, calcula su SHA-256 real y compáralo con el resumen del editor para detectar el archivo modificado."
    }
  },
  "backup-check": {
    "mode": "restore",
    "source": "Restore ticket\nsnapshot: nightly-1012\npath: /finance/targets.csv\nTrusted SHA-256: 99be699cae7c5b7837df07e36bcd09e2325b62d6c22fae5fea0e23ec6ab763d4\n\nBackup catalog\nnightly-1011  /finance/targets.csv\nnightly-1012  /finance/targets.csv\nnightly-1012  /finance/archive.csv",
    "snapshot": "nightly-1012",
    "restorePath": "/finance/targets.csv",
    "filename": "targets.csv",
    "verified": "99be699cae7c5b7837df07e36bcd09e2325b62d6c22fae5fea0e23ec6ab763d4",
    "snapshots": {
      "nightly-1011": {
        "/finance/targets.csv": "quarter,target\nQ3,240\n"
      },
      "nightly-1012": {
        "/finance/targets.csv": "quarter,target\nQ3,250\nQ4,280\n",
        "/finance/archive.csv": "quarter,target\nQ1,185\n"
      }
    },
    "goal": {
      "zh-Hant": "按復原工單輸入快照和檔案路徑，實際還原檔案並以 SHA-256 驗證。通過後可下載復原副本。",
      "zh-Hans": "按恢复工单输入快照和文件路径，实际恢复文件并用 SHA-256 验证。通过后可下载恢复副本。",
      "en": "Enter the snapshot and file path from the restore ticket. Restore the bytes and verify SHA-256. Download the recovered copy after validation.",
      "ja": "復元チケットのスナップショットとパスを入力して、実際にデータを復元し SHA-256 を検証します。検証後はコピーを保存できます。",
      "es": "Introduce la instantánea y ruta del ticket. Restaura el archivo, verifica su SHA-256 y descarga la copia recuperada."
    }
  },
  "signing-key": {
    "mode": "signature",
    "source": "Trusted key directory\nrelease-2026  active release signer\narchive-2025  retired\nSignature algorithm: ECDSA P-256 / SHA-256\n\nDetached signature (base64)\nyLsn7YmYvVYKLRFE8c5dsOXF9wSM4Xk6Bk4aF9ZWj3YrC6cTIWzDy3D1jISWwTtmu/yRA3V9aSU8BCCZ8Lnr0g==",
    "fileSamples": {
      "release-notes.txt": "Sentinel Academy\nRelease: 4.2\nApproved: yes\n",
      "release-notes-edited.txt": "Sentinel Academy\nRelease: 4.2\nApproved: no\n"
    },
    "publicKeys": {
      "release-2026": {
        "key_ops": [
          "verify"
        ],
        "ext": true,
        "kty": "EC",
        "x": "23TileIfTt4eEKvrM6nmF5cYpC3ORD7agC5NtNTG1Ww",
        "y": "AcQGBFfoHW7b2BhZyOLlw94hxTr46MtK_icCpvdzamY",
        "crv": "P-256"
      },
      "archive-2025": {
        "key_ops": [
          "verify"
        ],
        "ext": true,
        "kty": "EC",
        "x": "EQeXLg4AoxCbuP-sj33fSqGQkjpey9r6f9Ka8u4mxvw",
        "y": "Fc3Xgk3VWf2tJ2_aX2JhDHTItO8uyrdGKpmDKk_fuzY",
        "crv": "P-256"
      }
    },
    "signature": "yLsn7YmYvVYKLRFE8c5dsOXF9wSM4Xk6Bk4aF9ZWj3YrC6cTIWzDy3D1jISWwTtmu/yRA3V9aSU8BCCZ8Lnr0g==",
    "trustedKey": "release-2026",
    "verified": "54dbb38be680fa2b486c0ff98b052ee4fab269868327403a666dfea0642a64aa",
    "comparison": "f02a25e088877fb7e29c474762986439edb8fcd034bae2b5eed0a28e39b98741",
    "goal": {
      "zh-Hant": "按可信金鑰目錄輸入金鑰 ID，分別載入兩份發佈檔，執行 ECDSA 驗證並觀察改動對簽署的影響。",
      "zh-Hans": "按可信密钥目录输入密钥 ID，分别载入两份发布文件，执行 ECDSA 验证并观察改动如何影响签名。",
      "en": "Enter a key ID from the trusted directory. Load both release files and run ECDSA verification to see how changing the bytes affects the signature.",
      "ja": "信頼済みの鍵一覧から鍵 ID を入力し、二つのファイルを読み込んで ECDSA 署名を検証します。データの変更による違いを確認しましょう。",
      "es": "Introduce un ID del directorio de confianza. Carga ambos archivos y verifica sus firmas ECDSA para observar el efecto de cambiar los datos."
    },
    "title": {
      "zh-Hant": "驗證發佈簽署",
      "zh-Hans": "验证发布签名",
      "en": "Verify a release signature",
      "ja": "リリース署名を検証する",
      "es": "Verificar la firma de una versión"
    }
  }
};
