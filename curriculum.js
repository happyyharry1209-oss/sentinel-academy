const LEARNING_PATHS = [
  {
    "id": "fundamentals",
    "icon": "shield",
    "color": "violet",
    "level": "beginner",
    "minutes": 18,
    "text": {
      "zh-Hant": {
        "title": "網絡安全基礎",
        "description": "認識常用安全觀念，從保護帳戶和裝置開始。"
      },
      "zh-Hans": {
        "title": "网络安全基础",
        "description": "认识常用安全概念，从保护账户和设备开始。"
      },
      "en": {
        "title": "Cybersecurity foundations",
        "description": "Learn the core concepts and start protecting your accounts and devices."
      },
      "ja": {
        "title": "サイバーセキュリティの基礎",
        "description": "基本概念を学び、アカウントと端末の保護から始めましょう。"
      },
      "es": {
        "title": "Fundamentos de ciberseguridad",
        "description": "Aprende los conceptos clave y empieza a proteger tus cuentas y dispositivos."
      }
    },
    "lessons": [
      {
        "id": "security-goals",
        "text": {
          "zh-Hant": {
            "title": "安全的三個目標",
            "body": "機密性限制誰可以讀取資料。完整性讓你識別意外或未經授權的修改。可用性確保合法使用者在需要時可以使用系統。例如，限制共享文件的閱讀權限可以保護機密性，而版本紀錄有助維護完整性。"
          },
          "zh-Hans": {
            "title": "安全的三个目标",
            "body": "机密性限制谁可以读取数据。完整性让你识别意外或未经授权的修改。可用性确保合法用户在需要时可以使用系统。例如，限制共享文件的阅读权限可以保护机密性，而版本记录有助于维护完整性。"
          },
          "en": {
            "title": "Three goals of security",
            "body": "Confidentiality controls who can read information. Integrity protects it from unauthorized or unexpected changes. Availability keeps systems usable when authorized people need them. Restricting access to a shared document protects confidentiality, while version history helps you check integrity."
          },
          "ja": {
            "title": "セキュリティの三つの目標",
            "body": "機密性は情報を読める人を制限します。完全性は意図しない変更や権限のない変更から情報を守ります。可用性は権限のある人が必要なときにシステムを使えることです。共有文書の閲覧制限は機密性を、変更履歴は完全性を守る助けになります。"
          },
          "es": {
            "title": "Tres objetivos de seguridad",
            "body": "La confidencialidad limita quién puede leer los datos. La integridad protege los datos de cambios no autorizados o imprevistos. La disponibilidad permite que las personas autorizadas usen el sistema cuando lo necesitan. Los permisos de un documento protegen su confidencialidad y el historial de versiones ayuda a comprobar su integridad."
          }
        }
      },
      {
        "id": "account-safety",
        "text": {
          "zh-Hant": {
            "title": "保護你的帳戶",
            "body": "為每個帳戶使用獨立的長密碼，並用密碼管理器保管。在支援的服務啟用通行密鑰或多重要素驗證。將復原碼與日常登入裝置分開保管，以免遺失裝置時無法恢復帳戶。"
          },
          "zh-Hans": {
            "title": "保护你的账户",
            "body": "为每个账户使用独立的长密码，并用密码管理器保管。在支持的服务启用通行密钥或多因素认证。将恢复代码与日常登录设备分开保管，以免丢失设备时无法恢复账户。"
          },
          "en": {
            "title": "Protect your accounts",
            "body": "Use a unique, long password for each account and keep it in a password manager. Enable a passkey or multifactor authentication when supported. Store recovery codes separately from your everyday sign-in device so you can regain access if that device is lost."
          },
          "ja": {
            "title": "アカウントを保護する",
            "body": "アカウントごとに異なる長いパスワードを使い、パスワードマネージャーで管理します。対応するサービスではパスキーや多要素認証を有効にしましょう。端末をなくしても復旧できるよう、復旧コードは普段の端末とは別の場所に保管します。"
          },
          "es": {
            "title": "Protege tus cuentas",
            "body": "Usa una contraseña larga y única para cada cuenta y guárdala en un gestor de contraseñas. Activa una llave de acceso o la autenticación multifactor si se admite. Guarda los códigos de recuperación por separado del dispositivo que usas a diario."
          }
        }
      },
      {
        "id": "software-updates",
        "text": {
          "zh-Hant": {
            "title": "裝置更新與備份",
            "body": "為作業系統、瀏覽器與常用程式啟用自動更新。為重要資料保存至少一份可獨立存取的備份。定期試著復原一個檔案，確認備份可讀並記下復原步驟。"
          },
          "zh-Hans": {
            "title": "设备更新和备份",
            "body": "为操作系统、浏览器和常用程序启用自动更新。为重要数据保存至少一份可独立访问的备份。定期尝试恢复一个文件，确认备份可读并记录恢复步骤。"
          },
          "en": {
            "title": "Updates and backups",
            "body": "Enable automatic updates for your operating system, browser, and frequently used apps. Keep at least one independently accessible backup of important data. Periodically restore a file to confirm the backup is readable and record the recovery steps."
          },
          "ja": {
            "title": "端末の更新とバックアップ",
            "body": "OS、ブラウザー、よく使うアプリの自動更新を有効にしましょう。重要なデータには別の場所からアクセスできるバックアップを少なくとも一つ用意します。定期的にファイルを復元し、読めることを確認して手順を記録しましょう。"
          },
          "es": {
            "title": "Actualizaciones y copias de seguridad",
            "body": "Activa las actualizaciones automáticas del sistema, el navegador y las aplicaciones habituales. Conserva al menos una copia de los datos importantes a la que puedas acceder por separado. Restaura un archivo periódicamente para verificar la copia y registra los pasos."
          }
        }
      }
    ]
  },
  {
    "id": "cryptography",
    "icon": "key",
    "color": "teal",
    "level": "beginner",
    "minutes": 21,
    "text": {
      "zh-Hant": {
        "title": "密碼學入門",
        "description": "分辨加密、雜湊與數碼簽署，了解各自能保護甚麼。"
      },
      "zh-Hans": {
        "title": "密码学入门",
        "description": "区分加密、哈希和数字签名，了解各自能保护什么。"
      },
      "en": {
        "title": "Introduction to cryptography",
        "description": "Learn what encryption, hashes, and digital signatures each protect."
      },
      "ja": {
        "title": "暗号の入門",
        "description": "暗号化、ハッシュ、デジタル署名がそれぞれ何を守るか学びます。"
      },
      "es": {
        "title": "Introducción a la criptografía",
        "description": "Descubre qué protegen el cifrado, los hashes y las firmas digitales."
      }
    },
    "lessons": [
      {
        "id": "encryption",
        "text": {
          "zh-Hant": {
            "title": "加密與金鑰",
            "body": "加密使用金鑰將可讀資料轉成密文，有適當金鑰的一方可以解密。儲存裝置加密可降低裝置遺失時的資料外洩風險。將復原金鑰另外保管可以降低自己無法取回資料的風險。"
          },
          "zh-Hans": {
            "title": "加密和密钥",
            "body": "加密使用密钥将可读数据转为密文，拥有适当密钥的一方可以解密。存储设备加密可降低设备丢失时的数据泄露风险。将恢复密钥另行保管可以降低自己无法取回数据的风险。"
          },
          "en": {
            "title": "Encryption and keys",
            "body": "Encryption uses a key to transform readable data into ciphertext. Someone with the appropriate key can decrypt it. Device encryption reduces the risk of exposure if the device is lost. Keep the recovery key separately so you can regain access."
          },
          "ja": {
            "title": "暗号化と鍵",
            "body": "暗号化は鍵を使って読めるデータを暗号文に変換します。適切な鍵を持つ人は復号できます。端末の暗号化は紛失時の漏えいリスクを減らします。復旧鍵を別に保管すると、データを取り戻せる可能性が高まります。"
          },
          "es": {
            "title": "Cifrado y claves",
            "body": "El cifrado utiliza una clave para transformar datos legibles en texto cifrado. Quien tenga la clave adecuada puede descifrarlos. Cifrar un dispositivo reduce la exposición en caso de pérdida. Guarda la clave de recuperación por separado."
          }
        }
      },
      {
        "id": "hashes",
        "text": {
          "zh-Hant": {
            "title": "雜湊與檔案完整性",
            "body": "雜湊將資料對應到固定長度的摘要。下載檔案後，可用同一演算法計算摘要，再與可信來源公佈的值比對。來源本身的可信度是這項驗證的一部分。"
          },
          "zh-Hans": {
            "title": "哈希与文件完整性",
            "body": "哈希将数据映射为固定长度的摘要。下载文件后，可用同一算法计算摘要，再与可信来源公布的值比较。来源本身的可信度是这项验证的一部分。"
          },
          "en": {
            "title": "Hashes and file integrity",
            "body": "A hash maps data to a fixed-length digest. After downloading a file, compute its digest with the same algorithm and compare it with the value published by a trusted source. The trustworthiness of that source is part of the verification."
          },
          "ja": {
            "title": "ハッシュとファイルの完全性",
            "body": "ハッシュはデータを固定長のダイジェストに変換します。ファイルを取得したら同じアルゴリズムでダイジェストを計算し、信頼できる提供元の値と照合します。比較に使う値の出所も確認が必要です。"
          },
          "es": {
            "title": "Hashes e integridad de archivos",
            "body": "Un hash asigna a los datos un resumen de longitud fija. Al descargar un archivo, calcula su resumen con el mismo algoritmo y compáralo con el que publica una fuente de confianza. La fiabilidad de esa fuente forma parte de la comprobación."
          }
        }
      },
      {
        "id": "signatures",
        "text": {
          "zh-Hant": {
            "title": "數碼簽署",
            "body": "數碼簽署由持有私鑰的一方建立，其他人可用對應的公開金鑰驗證。驗證簽署可協助確認資料完整性，以及資料與簽署金鑰的關係。透過可信途徑取得公開金鑰，才能確認它屬於預期的簽署者。"
          },
          "zh-Hans": {
            "title": "数字签名",
            "body": "数字签名由持有私钥的一方创建，其他人可用对应的公钥验证。验证签名有助于确认数据完整性，以及数据与签名密钥的关系。通过可信途径获取公钥，才能确认它属于预期的签名者。"
          },
          "en": {
            "title": "Digital signatures",
            "body": "The holder of a private key creates a digital signature, and others can verify it using the corresponding public key. Verification helps establish data integrity and control of the signing key. Obtain the public key through a trusted channel to associate it with the expected signer."
          },
          "ja": {
            "title": "デジタル署名",
            "body": "秘密鍵を持つ人がデジタル署名を作り、対応する公開鍵で他の人が検証できます。検証によってデータの完全性と署名鍵との関係を確認できます。公開鍵は信頼できる経路で取得し、想定する署名者の鍵か確認しましょう。"
          },
          "es": {
            "title": "Firmas digitales",
            "body": "Quien posee una clave privada crea una firma digital y otras personas la verifican con la clave pública correspondiente. Esto ayuda a comprobar la integridad y el control de la clave de firma. Obtén la clave pública por un canal de confianza para asociarla con la persona firmante."
          }
        }
      }
    ]
  },
  {
    "id": "defense",
    "icon": "activity",
    "color": "blue",
    "level": "intermediate",
    "minutes": 24,
    "text": {
      "zh-Hant": {
        "title": "防禦與事件應變",
        "description": "解讀基本紀錄、記下證據，並演練事件通報。"
      },
      "zh-Hans": {
        "title": "防御和事件响应",
        "description": "解读基本日志、记录证据，并演练事件报告。"
      },
      "en": {
        "title": "Defense and incident response",
        "description": "Read basic logs, preserve observations, and practice reporting an incident."
      },
      "ja": {
        "title": "防御とインシデント対応",
        "description": "基本的なログを読み、観察内容を記録し、報告を練習します。"
      },
      "es": {
        "title": "Defensa y respuesta a incidentes",
        "description": "Lee registros básicos, conserva observaciones y practica cómo notificar un incidente."
      }
    },
    "lessons": [
      {
        "id": "logging",
        "text": {
          "zh-Hant": {
            "title": "閱讀登入紀錄",
            "body": "先找出時間、時區、帳戶和事件結果。與使用者核實情況，並與其他可靠紀錄比對。異常時間或地點是值得調查的線索，需要更多證據才能判斷發生了甚麼。"
          },
          "zh-Hans": {
            "title": "阅读登录日志",
            "body": "先找出时间、时区、账户和事件结果。与用户核实情况，并与其他可靠记录比对。异常时间或地点是值得调查的线索，需要更多证据才能判断发生了什么。"
          },
          "en": {
            "title": "Reading sign-in logs",
            "body": "Start with the timestamp, time zone, account, and event result. Check the circumstances with the account holder and compare with other trustworthy logs. An unexpected time or location warrants investigation and needs context to interpret."
          },
          "ja": {
            "title": "ログイン記録を読む",
            "body": "まず日時、タイムゾーン、アカウント、認証結果を確認します。利用者に状況を確かめ、他の信頼できるログと照合しましょう。予想外の時間や場所は調査の手掛かりです。判断には追加の情報が必要です。"
          },
          "es": {
            "title": "Lectura de registros de inicio de sesión",
            "body": "Identifica la hora, la zona horaria, la cuenta y el resultado. Confirma el contexto con la persona titular y contrasta otros registros fiables. Una hora o ubicación inesperada justifica investigar y requiere contexto para interpretarla."
          }
        }
      },
      {
        "id": "incident-notes",
        "text": {
          "zh-Hant": {
            "title": "記錄與通報",
            "body": "用時間線記下所見、已採取的行動與相關人員，把觀察與推測清楚標示。保留原始紀錄並使用既定管道通報安全團隊。分享的資料以調查所需為限。"
          },
          "zh-Hans": {
            "title": "记录与报告",
            "body": "用时间线记录所见、已采取的行动和相关人员，清楚标记观察与推测。保留原始记录并使用既定渠道报告安全团队。共享数据以调查所需为限。"
          },
          "en": {
            "title": "Documenting and reporting",
            "body": "Build a timeline of what you saw, what actions were taken, and who was involved. Label observations and hypotheses clearly. Preserve original records, use the established security reporting channel, and share only the data the investigation needs."
          },
          "ja": {
            "title": "記録と報告",
            "body": "観察した内容、取った行動、関係者を時系列で記録します。事実と仮説を明示し、元の記録は保持してください。所定の窓口から報告し、調査に必要な範囲のデータを共有しましょう。"
          },
          "es": {
            "title": "Documentación y notificación",
            "body": "Crea una cronología de lo observado, las acciones tomadas y las personas involucradas. Identifica claramente observaciones e hipótesis. Conserva los registros originales, usa el canal oficial y comparte solo los datos necesarios para la investigación."
          }
        }
      },
      {
        "id": "recovery",
        "text": {
          "zh-Hant": {
            "title": "復原與事後檢討",
            "body": "按照應變流程復原系統，在重新投入服務前核實權限、更新狀態及資料完整性。在事後檢討中記錄發現與負責跟進的人，並設定驗證改進措施的日期。"
          },
          "zh-Hans": {
            "title": "恢复与事后复盘",
            "body": "按照响应流程恢复系统，在重新投入服务前核实权限、更新状态和数据完整性。在事后复盘中记录发现和跟进负责人，并设置验证改进措施的日期。"
          },
          "en": {
            "title": "Recovery and review",
            "body": "Follow the response plan to restore systems. Verify permissions, update status, and data integrity before returning a service to use. In the review, record findings, assign follow-up owners, and set a date to verify the improvements."
          },
          "ja": {
            "title": "復旧と振り返り",
            "body": "対応計画に沿ってシステムを復旧します。サービス再開前に権限、更新状況、データの完全性を確認します。振り返りでは分かったことと担当者を記録し、改善を確認する日を決めましょう。"
          },
          "es": {
            "title": "Recuperación y revisión",
            "body": "Recupera los sistemas según el plan de respuesta. Verifica los permisos, las actualizaciones y la integridad de los datos antes de reactivar el servicio. En la revisión, documenta los hallazgos, asigna responsables y fija una fecha para verificar las mejoras."
          }
        }
      }
    ]
  }
];

const DEFENSIVE_CHALLENGES = [
  {
    "id": "phishing",
    "topic": "fundamentals",
    "icon": "mail",
    "color": "violet",
    "level": "beginner",
    "score": 50,
    "answer": 1,
    "text": {
      "zh-Hant": {
        "title": "判斷可疑郵件",
        "scenario": "你收到一封自稱來自公司 IT 的郵件，要求你在一小時內輸入密碼。下一步應該怎樣做？",
        "hint": "透過你原本就知道的管道查證寄件者。",
        "explanation": "使用公司既有通訊管道聯絡 IT，可避開郵件裡可能有問題的連結。",
        "options": [
          "點擊郵件連結登入",
          "用公司通訊錄聯絡 IT",
          "回信詢問對方的身分"
        ]
      },
      "zh-Hans": {
        "title": "判断可疑邮件",
        "scenario": "你收到一封自称来自公司 IT 的邮件，要求你在一小时内输入密码。下一步应该怎么做？",
        "hint": "通过你原本就知道的渠道核实发件人。",
        "explanation": "使用公司既有的通信渠道联系 IT，可避开邮件中可能有问题的链接。",
        "options": [
          "点击邮件链接登录",
          "用公司通讯录联系 IT",
          "回信询问对方的身份"
        ]
      },
      "en": {
        "title": "Spot a suspicious email",
        "scenario": "An email claiming to be from company IT asks you to enter your password within an hour. What should you do next?",
        "hint": "Verify the sender using a channel you already know.",
        "explanation": "Using your company’s existing contact channel lets you bypass the links in the message.",
        "options": [
          "Sign in through the link",
          "Contact IT via the company directory",
          "Reply and ask who sent it"
        ]
      },
      "ja": {
        "title": "不審なメールを見分ける",
        "scenario": "社内 IT 部門を名乗るメールが、１時間以内にパスワードを入力するよう求めています。次に何をしますか？",
        "hint": "普段から知っている経路で送信者を確認しましょう。",
        "explanation": "社内の既存の連絡先を使えば、メール内の不審なリンクを経由せずに確認できます。",
        "options": [
          "メールのリンクからログインする",
          "社内の連絡先一覧から IT 部門に連絡する",
          "返信して差出人を尋ねる"
        ]
      },
      "es": {
        "title": "Detecta un correo sospechoso",
        "scenario": "Un correo que dice venir del equipo de TI pide que introduzcas tu contraseña antes de una hora. ¿Qué haces?",
        "hint": "Verifica el remitente por un canal que ya conozcas.",
        "explanation": "Usar el canal oficial de la empresa evita los enlaces potencialmente fraudulentos del correo.",
        "options": [
          "Inicias sesión desde el enlace",
          "Contactas a TI por el directorio interno",
          "Respondes para preguntar quién lo envió"
        ]
      }
    }
  },
  {
    "id": "verify-download",
    "topic": "cryptography",
    "icon": "fingerprint",
    "color": "teal",
    "level": "beginner",
    "score": 50,
    "answer": 2,
    "text": {
      "zh-Hant": {
        "title": "驗證下載檔案",
        "scenario": "你從官方網站下載了一個檔案，發行者同時公佈了 SHA-256 雜湊值。如何檢查這個檔案的完整性？",
        "hint": "用相同的演算法計算手上的檔案。",
        "explanation": "本機算出的雜湊與可信來源公佈的值相符，表示檔案內容與該摘要相符。",
        "options": [
          "比較檔案名稱",
          "確認檔案大小相似",
          "比對本機 SHA-256 和官方公佈的值"
        ]
      },
      "zh-Hans": {
        "title": "验证下载文件",
        "scenario": "你从官方网站下载了一个文件，发布者同时公布了 SHA-256 哈希值。如何检查该文件的完整性？",
        "hint": "用相同的算法计算手中的文件。",
        "explanation": "本机算出的哈希与可信来源公布的值一致，表示文件内容与该摘要相符。",
        "options": [
          "比较文件名",
          "确认文件大小相近",
          "比对本机 SHA-256 和官方公布值"
        ]
      },
      "en": {
        "title": "Verify a download",
        "scenario": "You downloaded a file from its publisher, who also publishes a SHA-256 digest. How do you check the file’s integrity?",
        "hint": "Use the same algorithm on the file you have.",
        "explanation": "A matching SHA-256 digest from a trusted source shows the downloaded file matches that digest.",
        "options": [
          "Compare file names",
          "Check that the file sizes are similar",
          "Compare the local SHA-256 digest with the published one"
        ]
      },
      "ja": {
        "title": "ダウンロードを検証する",
        "scenario": "公式サイトから取得したファイルの SHA-256 値が公開されています。完全性をどう確認しますか？",
        "hint": "手元のファイルに同じアルゴリズムを適用します。",
        "explanation": "計算した SHA-256 値が信頼できる公開値と一致すれば、ファイルはそのダイジェストと一致しています。",
        "options": [
          "ファイル名を比べる",
          "ファイルサイズが近いか確認する",
          "手元の SHA-256 値と公開値を比べる"
        ]
      },
      "es": {
        "title": "Verifica una descarga",
        "scenario": "Descargaste un archivo de su sitio oficial y el editor publicó un resumen SHA-256. ¿Cómo compruebas la integridad?",
        "hint": "Usa el mismo algoritmo en el archivo descargado.",
        "explanation": "Si el SHA-256 calculado coincide con el de la fuente de confianza, el archivo corresponde a ese resumen.",
        "options": [
          "Comparas los nombres de archivo",
          "Compruebas que los tamaños sean similares",
          "Comparas el SHA-256 local con el publicado"
        ]
      }
    }
  },
  {
    "id": "unusual-sign-in",
    "topic": "defense",
    "icon": "activity",
    "color": "blue",
    "level": "intermediate",
    "score": 100,
    "answer": 0,
    "text": {
      "zh-Hant": {
        "title": "調查異常登入",
        "scenario": "紀錄顯示帳戶凌晨 03:14 登入成功，四分鐘後使用者回報收到未預期的驗證通知。你應該先怎樣處理？",
        "hint": "保留有時間戳的證據，並使用既定管道。",
        "explanation": "保留相關紀錄，並將登入與使用者通報交給安全團隊依流程調查。",
        "options": [
          "保留相關紀錄並通報",
          "刪除紀錄以免引起誤會",
          "等待同一警示再次出現"
        ]
      },
      "zh-Hans": {
        "title": "调查异常登录",
        "scenario": "日志显示账户凌晨 03:14 登录成功，四分钟后用户报告收到意外的验证通知。你应该先怎么处理？",
        "hint": "保留带有时间戳的证据，并使用既定渠道。",
        "explanation": "保留相关记录，并将登录与用户报告交给安全团队依照流程调查。",
        "options": [
          "保留相关记录并报告",
          "删除记录以免引起误会",
          "等待同一警报再次出现"
        ]
      },
      "en": {
        "title": "Investigate an unusual sign-in",
        "scenario": "A log shows a successful sign-in at 03:14. Four minutes later, the user reports an unexpected verification prompt. What should you do first?",
        "hint": "Preserve timestamped evidence and use the established channel.",
        "explanation": "Preserve the records and report the sign-in and the user’s observation for investigation.",
        "options": [
          "Preserve relevant records and report",
          "Delete the records to avoid confusion",
          "Wait for the same alert to recur"
        ]
      },
      "ja": {
        "title": "不審なログインを調べる",
        "scenario": "03:14 にログイン成功の記録があり、４分後に利用者が身に覚えのない認証通知を報告しました。最初に何をしますか？",
        "hint": "日時付きの記録を保存し、所定の窓口を使います。",
        "explanation": "記録を残し、利用者の報告とログインの情報をセキュリティチームに伝え、調査につなげます。",
        "options": [
          "関連する記録を保存し、報告する",
          "誤解を避けるために記録を削除する",
          "同じ警告がもう一度出るまで待つ"
        ]
      },
      "es": {
        "title": "Investiga un inicio de sesión inusual",
        "scenario": "El registro muestra un acceso correcto a las 03:14. Cuatro minutos después, la persona usuaria informa de una solicitud de verificación inesperada. ¿Qué haces primero?",
        "hint": "Conserva las pruebas con fecha y usa el canal oficial.",
        "explanation": "Conserva los registros y comunica el acceso y la observación de la persona al equipo de seguridad.",
        "options": [
          "Conservas los registros relevantes y notificas",
          "Borras los registros para evitar confusión",
          "Esperas a que se repita el aviso"
        ]
      }
    }
  },
  {
    "id": "backup-check",
    "topic": "fundamentals",
    "icon": "archive",
    "color": "gold",
    "level": "beginner",
    "score": 50,
    "answer": 2,
    "text": {
      "zh-Hant": {
        "title": "確認備份可用",
        "scenario": "你已為重要文件設定自動備份。哪個方法最能確認在需要時可以使用備份？",
        "hint": "試着取回你知道內容的檔案。",
        "explanation": "實際從備份復原檔案，能驗證備份可讀並確認復原步驟。",
        "options": [
          "確認備份資料夾的名稱",
          "查看備份服務的圖示",
          "復原一個檔案並核對內容"
        ]
      },
      "zh-Hans": {
        "title": "确认备份可用",
        "scenario": "你已为重要文件设置自动备份。哪种方法最能确认在需要时可以使用备份？",
        "hint": "试着取回你知道内容的文件。",
        "explanation": "实际从备份恢复文件，可以验证备份可读并确认恢复步骤。",
        "options": [
          "确认备份文件夹的名称",
          "查看备份服务的图标",
          "恢复一个文件并核对内容"
        ]
      },
      "en": {
        "title": "Test a backup",
        "scenario": "You’ve set up automatic backups for important documents. Which action best confirms that a backup will be usable?",
        "hint": "Try retrieving a file whose contents you already know.",
        "explanation": "Restoring a file verifies that the backup can be read and that you know the recovery steps.",
        "options": [
          "Check the backup folder’s name",
          "Check the backup service’s icon",
          "Restore a file and verify its contents"
        ]
      },
      "ja": {
        "title": "バックアップを確認する",
        "scenario": "重要書類の自動バックアップを設定しました。必要なときに使えるか、どう確認しますか？",
        "hint": "中身を知っているファイルを取り出してみましょう。",
        "explanation": "ファイルを復元すると、バックアップが読めることと復元手順を確認できます。",
        "options": [
          "バックアップのフォルダー名を確認する",
          "サービスのアイコンを確認する",
          "ファイルを復元して内容を確かめる"
        ]
      },
      "es": {
        "title": "Prueba una copia de seguridad",
        "scenario": "Configuraste copias automáticas de documentos importantes. ¿Qué confirma mejor que podrás usarlas?",
        "hint": "Intenta recuperar un archivo que ya conozcas.",
        "explanation": "Restaurar un archivo confirma que la copia se puede leer y que conoces los pasos.",
        "options": [
          "Compruebas el nombre de la carpeta",
          "Miras el icono del servicio de copias",
          "Restauras un archivo y verificas su contenido"
        ]
      }
    }
  },
  {
    "id": "signing-key",
    "topic": "cryptography",
    "icon": "key",
    "color": "teal",
    "level": "intermediate",
    "score": 100,
    "answer": 1,
    "text": {
      "zh-Hant": {
        "title": "選擇驗證金鑰",
        "scenario": "同事送來一份附有數碼簽署的文件。你應該選用哪一把金鑰驗證簽署？",
        "hint": "驗證者只需要一把可公開取得的金鑰。",
        "explanation": "經可信途徑取得簽署者的公開金鑰，可以核對簽署及金鑰身分。",
        "options": [
          "你自己的私鑰",
          "經可信途徑取得的簽署者公開金鑰",
          "另一位同事的公開金鑰"
        ]
      },
      "zh-Hans": {
        "title": "选择验证密钥",
        "scenario": "同事发来一份附有数字签名的文件。你应该使用哪把密钥验证签名？",
        "hint": "验证者只需要一把可公开获取的密钥。",
        "explanation": "通过可信途径获取签名者的公钥，可以核对签名和密钥身份。",
        "options": [
          "你自己的私钥",
          "通过可信渠道获取的签名者公钥",
          "另一位同事的公钥"
        ]
      },
      "en": {
        "title": "Choose a verification key",
        "scenario": "A colleague sends a digitally signed document. Which key should you use to verify the signature?",
        "hint": "Verification only requires a key that can be shared publicly.",
        "explanation": "A trusted copy of the signer’s public key ties the verification to the expected signer.",
        "options": [
          "Your own private key",
          "The signer’s public key obtained through a trusted channel",
          "A different colleague’s public key"
        ]
      },
      "ja": {
        "title": "検証用の鍵を選ぶ",
        "scenario": "同僚からデジタル署名付きの文書を受け取りました。検証にはどの鍵を使いますか？",
        "hint": "検証に必要なのは公開できる鍵です。",
        "explanation": "信頼できる経路で取得した署名者の公開鍵を使うと、想定した署名者と結び付けて検証できます。",
        "options": [
          "自分の秘密鍵",
          "信頼できる経路で入手した署名者の公開鍵",
          "別の同僚の公開鍵"
        ]
      },
      "es": {
        "title": "Elige una clave de verificación",
        "scenario": "Un colega envía un documento con firma digital. ¿Qué clave usas para verificarla?",
        "hint": "La verificación usa una clave que se puede compartir públicamente.",
        "explanation": "Una copia fiable de la clave pública permite vincular la verificación con la persona firmante esperada.",
        "options": [
          "Tu propia clave privada",
          "La clave pública de la persona firmante obtenida por un canal fiable",
          "La clave pública de otro colega"
        ]
      }
    }
  },
  {
    "id": "incident-timeline",
    "topic": "defense",
    "icon": "clock",
    "color": "blue",
    "level": "intermediate",
    "score": 100,
    "answer": 0,
    "text": {
      "zh-Hant": {
        "title": "整理事件時間線",
        "scenario": "你從香港和日本的系統取得紀錄，兩份紀錄各自使用當地時間。如何建立可核對的事件時間線？",
        "hint": "選擇共同時區，並保存原紀錄供核對。",
        "explanation": "將副本換算到同一時區，保留原始時間與時區，可比較次序並追溯來源。",
        "options": [
          "轉換副本至同一時區，保留原紀錄",
          "直接按照畫面上的時間排序",
          "刪除時區欄位並保留時間"
        ]
      },
      "zh-Hans": {
        "title": "整理事件时间线",
        "scenario": "你从香港和日本的系统获取日志，两份日志各自使用当地时间。如何建立可核对的事件时间线？",
        "hint": "选择统一时区，并保留原始记录以便核对。",
        "explanation": "将副本换算到同一时区，保留原始时间和时区，方便比较顺序并追溯来源。",
        "options": [
          "转换副本至同一时区，保留原始日志",
          "直接按屏幕上的时间排序",
          "删除时区字段并保留时间"
        ]
      },
      "en": {
        "title": "Build an incident timeline",
        "scenario": "Logs from Hong Kong and Japan both use local time. How do you create a timeline that can be checked later?",
        "hint": "Choose a common time zone and keep the original records.",
        "explanation": "Converting copies to one time zone makes events comparable. Retaining originals preserves the evidence.",
        "options": [
          "Normalize copies to one zone and keep the originals",
          "Sort directly by the displayed times",
          "Remove the time zones and keep the times"
        ]
      },
      "ja": {
        "title": "インシデントの時系列を作る",
        "scenario": "香港と日本のシステムのログが、それぞれ現地時間で記録されています。後から検証できる時系列をどう作りますか？",
        "hint": "共通のタイムゾーンを選び、元の記録も保管します。",
        "explanation": "作業用のコピーを同じタイムゾーンに変換すると順序を比較できます。元のログを残すと根拠も確認できます。",
        "options": [
          "コピーの時刻を統一し、元のログを保持する",
          "表示された時刻でそのまま並べ替える",
          "タイムゾーンの欄を消して時刻だけ残す"
        ]
      },
      "es": {
        "title": "Crea una cronología de incidentes",
        "scenario": "Los registros de Hong Kong y Japón usan sus respectivas horas locales. ¿Cómo elaboras una cronología verificable?",
        "hint": "Elige una zona horaria común y guarda los registros originales.",
        "explanation": "Convertir copias a una zona común permite comparar los eventos. Conservar los originales mantiene las pruebas.",
        "options": [
          "Normalizas las copias a una zona y guardas los originales",
          "Ordenas directamente por la hora mostrada",
          "Borras las zonas horarias y conservas las horas"
        ]
      }
    }
  }
];
