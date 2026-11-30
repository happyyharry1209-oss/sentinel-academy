// Original defensive learning paths with their practice exercises.
LEARNING_PATHS.push(
  {
    "id": "network",
    "icon": "globe",
    "color": "blue",
    "level": "beginner",
    "minutes": 24,
    "text": {
      "zh-Hant": {
        "title": "網絡與 DNS 基礎",
        "description": "按順序排查連線、名稱解析和 HTTPS 問題。"
      },
      "zh-Hans": {
        "title": "网络与 DNS 基础",
        "description": "按顺序排查连接、名称解析和 HTTPS 问题。"
      },
      "en": {
        "title": "Networking and DNS essentials",
        "description": "Diagnose connectivity, name resolution, and HTTPS in order."
      },
      "ja": {
        "title": "ネットワークと DNS の基礎",
        "description": "接続、名前解決、HTTPS の順に問題を切り分けます。"
      },
      "es": {
        "title": "Redes y DNS",
        "description": "Diagnostica en orden la conectividad, la resolución de nombres y HTTPS."
      }
    },
    "lessons": [
      {
        "id": "network-diagnosis",
        "text": {
          "zh-Hant": {
            "title": "按層排查連線",
            "body": "診斷時先分辨裝置是否連上本地網絡，再看名稱是否能解析、服務是否回應。只有一部裝置出問題時，先與同一網絡上能正常使用的裝置比較。若多部裝置都受影響，檢查它們共用的連線或服務。",
            "practice": "某網站只有你的手提電腦打不開，手機在同一 Wi-Fi 可以使用。寫下兩項你會比較的設定，例如網絡狀態和 DNS。"
          },
          "zh-Hans": {
            "title": "分层排查连接",
            "body": "诊断时先判断设备是否连接到本地网络，再看域名能否解析、服务是否响应。只有一台设备出问题时，先与同一网络上能正常使用的设备比较。多台设备都受影响时，检查它们共用的连接或服务。",
            "practice": "某网站只有你的笔记本电脑打不开，手机在同一 Wi-Fi 可以使用。写下两项你会比较的设置，例如网络状态和 DNS。"
          },
          "en": {
            "title": "Diagnose one layer at a time",
            "body": "Check whether the device is connected locally, whether the name resolves, and whether the service responds. If only one device fails, compare it with a working device on the same network. If several fail, identify which connection or service they share.",
            "practice": "A site fails on your laptop but works on your phone using the same Wi-Fi. Write down two settings to compare, such as connection status and DNS."
          },
          "ja": {
            "title": "接続を段階的に切り分ける",
            "body": "まず端末がローカルネットワークにつながっているか、次に名前が解決されるか、最後にサービスが応答するかを確認します。１台だけで起こるなら同じネットワークの正常な端末と比較します。複数台なら共通する接続やサービスを調べます。",
            "practice": "同じ Wi-Fi でスマートフォンから開けるサイトが、ノート PC では開けません。接続状態や DNS など、比較する設定を二つ挙げてください。"
          },
          "es": {
            "title": "Diagnóstico por capas",
            "body": "Comprueba primero la conexión local, después la resolución del nombre y por último la respuesta del servicio. Si falla un solo dispositivo, compáralo con otro que funcione en la misma red. Si fallan varios, identifica qué conexión o servicio comparten.",
            "practice": "Un sitio falla en tu portátil y funciona en el móvil con la misma Wi-Fi. Anota dos ajustes que compararías, como el estado de conexión y el DNS."
          }
        }
      },
      {
        "id": "dns-records",
        "text": {
          "zh-Hant": {
            "title": "DNS 名稱與快取",
            "body": "DNS 將名稱對應到紀錄。A 紀錄提供 IPv4 位址，AAAA 提供 IPv6 位址，CNAME 指向另一個名稱。TTL 告訴解析器可把答案快取多久。更改紀錄後，各地的解析器可能在舊快取到期前仍回傳舊答案。",
            "practice": "同一網域剛換了伺服器。兩部裝置得到不同答案時，寫下你會記錄的名稱、紀錄類型和剩餘 TTL。"
          },
          "zh-Hans": {
            "title": "DNS 名称与缓存",
            "body": "DNS 将名称映射到记录。A 记录提供 IPv4 地址，AAAA 提供 IPv6 地址，CNAME 指向另一个名称。TTL 告诉解析器答案可缓存多久。记录更改后，各地的解析器可能在旧缓存到期前仍返回旧答案。",
            "practice": "同一域名刚更换服务器。两台设备得到不同答案时，写下你会记录的名称、记录类型和剩余 TTL。"
          },
          "en": {
            "title": "DNS records and caching",
            "body": "DNS maps names to records. An A record supplies an IPv4 address, AAAA supplies IPv6, and CNAME points to another name. A record’s TTL tells resolvers how long to cache an answer. After an update, resolvers can return an older answer until its cache expires.",
            "practice": "A domain just changed servers. When two devices return different answers, write down the name, record type, and remaining TTL you would collect."
          },
          "ja": {
            "title": "DNS レコードとキャッシュ",
            "body": "DNS は名前をレコードに対応付けます。A は IPv4、AAAA は IPv6 を返し、CNAME は別の名前を指します。TTL は回答をキャッシュできる時間です。更新後も以前のキャッシュが期限切れになるまでは、古い回答が返る場合があります。",
            "practice": "サーバー切り替え直後、二つの端末で結果が異なりました。記録すべき名前、レコード種別、残りの TTL を確認してください。"
          },
          "es": {
            "title": "Registros y caché DNS",
            "body": "DNS asocia nombres con registros. A proporciona una dirección IPv4, AAAA una IPv6 y CNAME apunta a otro nombre. El TTL indica cuánto tiempo puede almacenarse una respuesta en caché. Tras un cambio, algunos resolutores pueden seguir devolviendo la respuesta anterior hasta que caduque.",
            "practice": "Un dominio acaba de cambiar de servidor. Dos dispositivos devuelven respuestas distintas. Anota el nombre, el tipo de registro y el TTL restante que recogerías."
          }
        }
      },
      {
        "id": "https-trust",
        "text": {
          "zh-Hant": {
            "title": "HTTPS 憑證與名稱",
            "body": "HTTPS 使用 TLS 保護瀏覽器與服務之間的通訊。瀏覽器會檢查憑證是否有效、簽發鏈是否可信，以及憑證名稱是否與造訪的網域相符。遇到憑證警告時，先核對網址和裝置時間，再把錯誤交給管理員確認。",
            "practice": "試辨別憑證名稱不符和服務無回應的差異。前者表示通訊已走到憑證驗證階段。"
          },
          "zh-Hans": {
            "title": "HTTPS 证书与名称",
            "body": "HTTPS 使用 TLS 保护浏览器与服务之间的通信。浏览器检查证书是否有效、签发链是否可信，以及证书名称是否与访问的域名相符。遇到证书警告时，先核对网址和设备时间，再将错误交给管理员确认。",
            "practice": "试区分证书名称不匹配和服务无响应。前者表示通信已进入证书验证阶段。"
          },
          "en": {
            "title": "HTTPS certificates and names",
            "body": "HTTPS uses TLS to protect traffic between a browser and service. The browser checks the certificate’s validity, trust chain, and match for the hostname. For a certificate warning, verify the address and device clock, then report the error to the service operator.",
            "practice": "Compare a hostname mismatch with a service timing out. The mismatch shows that the connection got as far as certificate validation."
          },
          "ja": {
            "title": "HTTPS の証明書と名前",
            "body": "HTTPS は TLS でブラウザーとサービスの通信を保護します。ブラウザーは証明書の有効性、信頼チェーン、接続先名との一致を確認します。警告が出たら URL と端末時刻を確認し、エラーを管理者に伝えます。",
            "practice": "証明書の名前不一致と接続タイムアウトを比較してください。名前不一致は証明書の検証段階まで到達したことを示します。"
          },
          "es": {
            "title": "Certificados HTTPS y nombres",
            "body": "HTTPS usa TLS para proteger el tráfico. El navegador comprueba la vigencia del certificado, su cadena de confianza y la coincidencia con el nombre del sitio. Ante un aviso, verifica la dirección y el reloj del dispositivo, y comunica el error al responsable del servicio.",
            "practice": "Compara un nombre de certificado que no coincide con una conexión que agota el tiempo de espera. El primer caso llegó hasta la validación del certificado."
          }
        }
      }
    ]
  },
  {
    "id": "web",
    "icon": "shield",
    "color": "violet",
    "level": "intermediate",
    "minutes": 27,
    "text": {
      "zh-Hant": {
        "title": "網站防護基礎",
        "description": "理解 HTTP 回應、登入工作階段和伺服器端權限檢查。"
      },
      "zh-Hans": {
        "title": "网站防护基础",
        "description": "理解 HTTP 响应、登录会话和服务器端权限检查。"
      },
      "en": {
        "title": "Web application defense",
        "description": "Understand HTTP responses, sign-in sessions, and server-side access checks."
      },
      "ja": {
        "title": "ウェブアプリの防御",
        "description": "HTTP 応答、ログインセッション、サーバー側の権限確認を学びます。"
      },
      "es": {
        "title": "Defensa de aplicaciones web",
        "description": "Comprende las respuestas HTTP, las sesiones y las comprobaciones de permisos en el servidor."
      }
    },
    "lessons": [
      {
        "id": "http-status",
        "text": {
          "zh-Hant": {
            "title": "看懂 HTTP 狀態碼",
            "body": "狀態碼幫助你選擇下一個排查方向。401 表示請求需要有效的驗證憑據，403 表示伺服器拒絕請求，404 表示找不到資源或伺服器選擇不透露它，5xx 則提示服務端有問題。診斷時把狀態碼和應用程式紀錄一起看。",
            "practice": "使用者在登入後仍收到 403。比較核對角色與要求使用者重設密碼，哪一步能更直接解釋這個現象？"
          },
          "zh-Hans": {
            "title": "看懂 HTTP 状态码",
            "body": "状态码帮助你选择下一步排查方向。401 表示请求需要有效的认证凭据，403 表示服务器拒绝请求，404 表示找不到资源或服务器选择不透露它，5xx 则提示服务端有问题。诊断时结合应用程序日志一起看。",
            "practice": "用户登录后仍收到 403。比较核对角色与要求用户重置密码，哪一步能更直接解释这一现象？"
          },
          "en": {
            "title": "Read HTTP status codes",
            "body": "Status codes guide your next diagnostic step. A 401 indicates valid authentication credentials are needed, 403 means the server refuses the request, and 404 can mean the resource is absent or the server chooses not to disclose it. A 5xx response indicates a server-side problem. Compare the code with application logs.",
            "practice": "A signed-in user receives a 403. Which first step could explain it more directly: checking their role or asking them to reset their password?"
          },
          "ja": {
            "title": "HTTP ステータスコードを読む",
            "body": "401 は有効な認証情報が必要、403 はサーバーが要求を拒否、404 はリソースがないか存在が公開されていないことを示します。5xx はサーバー側の問題を表します。診断ではコードとアプリケーションログを照合します。",
            "practice": "ログイン済みの利用者に 403 が返りました。役割の確認とパスワードの再設定のどちらが状況の説明に役立つでしょうか。"
          },
          "es": {
            "title": "Interpretar códigos HTTP",
            "body": "Un 401 indica que se necesitan credenciales válidas; un 403, que el servidor rechaza la solicitud; un 404, que el recurso no se encuentra o el servidor decide no revelar su existencia. Un 5xx señala un problema del servidor. Contrasta el código con los registros de la aplicación.",
            "practice": "Una persona que ya inició sesión recibe un 403. ¿Qué explicaría mejor el problema en primera instancia: comprobar su rol o pedirle que cambie su contraseña?"
          }
        }
      },
      {
        "id": "session-cookies",
        "text": {
          "zh-Hant": {
            "title": "保護登入工作階段",
            "body": "工作階段 Cookie 可能代表已登入的身分。Secure 限制瀏覽器透過安全連線傳送 Cookie，HttpOnly 限制一般前端腳本讀取，SameSite 控制不同網站情境下是否會附帶 Cookie。三個設定各自處理不同風險，配合合理的到期時間及伺服器端登出才能完整管理工作階段。",
            "practice": "審查包含 Secure 和 SameSite=Lax 的登入 Cookie。找出哪個設定可限制前端腳本讀取它。"
          },
          "zh-Hans": {
            "title": "保护登录会话",
            "body": "会话 Cookie 可能代表已登录的身份。Secure 限制浏览器通过安全连接发送 Cookie，HttpOnly 限制普通前端脚本读取，SameSite 控制跨站场景下是否附带 Cookie。三个设置各自处理不同风险，并可配合合理的有效期和服务端登出管理会话。",
            "practice": "审查包含 Secure 和 SameSite=Lax 的登录 Cookie。找出哪个设置可以限制前端脚本读取它。"
          },
          "en": {
            "title": "Protect sign-in sessions",
            "body": "A session cookie may represent a signed-in identity. Secure restricts its transmission to secure connections. HttpOnly restricts access from ordinary page scripts. SameSite controls when a browser includes the cookie in cross-site contexts. Pair these controls with appropriate expiration and server-side session invalidation.",
            "practice": "Review a session cookie with Secure and SameSite=Lax. Which setting would limit access from front-end scripts?"
          },
          "ja": {
            "title": "ログインセッションを守る",
            "body": "セッション Cookie はログインした利用者を表すことがあります。Secure は安全な通信での送信に限定し、HttpOnly はページのスクリプトからの読み取りを制限します。SameSite は別サイトとのやり取りで Cookie を送る条件を制御します。有効期限やサーバー側での無効化も併用します。",
            "practice": "Secure と SameSite=Lax が付いた Cookie を確認してください。フロントエンドのスクリプトからの読み取りを制限する属性を挙げましょう。"
          },
          "es": {
            "title": "Proteger las sesiones",
            "body": "Una cookie de sesión puede representar una identidad autenticada. Secure limita su envío a conexiones seguras; HttpOnly restringe su lectura desde scripts de la página; SameSite controla cuándo se envía entre sitios. Combina esos controles con un vencimiento adecuado y la invalidación de sesiones en el servidor.",
            "practice": "Revisa una cookie con Secure y SameSite=Lax. ¿Qué ajuste limitaría la lectura desde scripts de la página?"
          }
        }
      },
      {
        "id": "server-authorization",
        "text": {
          "zh-Hant": {
            "title": "在伺服器檢查權限",
            "body": "驗證身分回答「這是誰」，授權回答「這個人能對資源做甚麼」。每個要讀取或修改受保護資源的請求，都應由伺服器確認身分、資源及動作是否符合政策。審查時用合法測試帳戶分別驗證允許及拒絕的情境。",
            "practice": "為一個文件頁寫下兩個測試案例：文件成員可讀取，以及同公司的其他使用者只有獲授權才可讀取。"
          },
          "zh-Hans": {
            "title": "在服务器检查权限",
            "body": "身份验证回答「这是谁」，授权回答「此人能对资源做什么」。每个读取或修改受保护资源的请求，都应由服务器确认身份、资源和操作是否符合策略。审查时用合法测试账户分别验证允许和拒绝的场景。",
            "practice": "为一个文档页面写两个测试用例：文档成员可以读取，同公司的其他用户只有获得授权才能读取。"
          },
          "en": {
            "title": "Check permissions on the server",
            "body": "Authentication establishes identity. Authorization decides which actions that identity can take on a resource. The server should check identity, resource, and action for every protected read or write. Use authorized test accounts to confirm decisions for both permitted and denied cases.",
            "practice": "Write two access test cases for a document: a document member may read it, and another employee needs an explicit grant before reading it."
          },
          "ja": {
            "title": "サーバー側で権限を確認する",
            "body": "認証では利用者の身元を確認し、認可ではリソースに対して許される操作を決めます。保護された読み書きの要求ごとに、サーバーが利用者、リソース、操作を確認します。許可と拒否の両方を認可済みのテストアカウントで確かめます。",
            "practice": "文書のアクセス確認を二つ書き出してください。メンバーは読めることと、同じ会社の別の利用者には個別に許可が必要なことです。"
          },
          "es": {
            "title": "Comprobar permisos en el servidor",
            "body": "La autenticación identifica a una persona. La autorización decide qué acciones puede realizar sobre un recurso. Ante cada lectura o escritura protegida, el servidor debe comprobar identidad, recurso y acción. Usa cuentas de prueba autorizadas para verificar tanto los accesos permitidos como los denegados.",
            "practice": "Escribe dos pruebas para un documento: un miembro puede leerlo y otra persona de la empresa necesita autorización explícita antes de leerlo."
          }
        }
      }
    ]
  },
  {
    "id": "forensics",
    "icon": "fingerprint",
    "color": "teal",
    "level": "intermediate",
    "minutes": 28,
    "text": {
      "zh-Hant": {
        "title": "數碼鑑證入門",
        "description": "保存證據、理解檔案中繼資料，並從多份紀錄找出能支持的結論。"
      },
      "zh-Hans": {
        "title": "数字取证入门",
        "description": "保存证据、理解文件元数据，并从多份记录找出有证据支持的结论。"
      },
      "en": {
        "title": "Digital forensics essentials",
        "description": "Preserve evidence, read file metadata, and reach conclusions supported by records."
      },
      "ja": {
        "title": "デジタルフォレンジック入門",
        "description": "証拠を保全し、メタデータを読み、記録に基づく判断を行います。"
      },
      "es": {
        "title": "Fundamentos de análisis forense digital",
        "description": "Conserva evidencias, lee metadatos y extrae conclusiones respaldadas por registros."
      }
    },
    "lessons": [
      {
        "id": "evidence-copies",
        "text": {
          "zh-Hant": {
            "title": "保存原始證據",
            "body": "先記錄來源、取得時間、取得方式和處理人。保管原始檔，記下雜湊，再用工作副本進行分析。相同雜湊可支持副本內容一致的判斷，來源及可信度仍要由取得紀錄和其他證據支持。",
            "practice": "為匯出的登入紀錄列出四個交接欄位，例如來源系統、取得時間、持有人和檔案雜湊。"
          },
          "zh-Hans": {
            "title": "保存原始证据",
            "body": "先记录来源、获取时间、获取方式和经手人。保存原始文件，记录哈希，再用工作副本分析。相同哈希支持副本内容一致的判断，来源和可信度仍需要获取记录和其他证据支持。",
            "practice": "为导出的登录日志列出四个交接字段，例如来源系统、获取时间、持有人和文件哈希。"
          },
          "en": {
            "title": "Preserve original evidence",
            "body": "Record the source, collection time, method, and handler. Preserve the original, record its hash, and analyze a working copy. Matching hashes support a conclusion that the bytes match. Collection records and other evidence establish where the material came from and how much confidence to place in it.",
            "practice": "List four fields for handing off an exported sign-in log: source system, collection time, custodian, and file hash."
          },
          "ja": {
            "title": "元の証拠を保全する",
            "body": "出所、取得時刻、取得方法、担当者を記録します。原本を保管してハッシュ値を記録し、分析には作業用コピーを使います。ハッシュの一致は内容が同じことの根拠になります。出所と信頼性は取得記録や他の証拠で確認します。",
            "practice": "エクスポートしたログの引き継ぎ項目を四つ挙げてください。取得元、取得時刻、管理者、ファイルのハッシュ値などです。"
          },
          "es": {
            "title": "Conservar la evidencia original",
            "body": "Documenta el origen, la hora de recogida, el método y la persona responsable. Conserva el original, registra su hash y analiza una copia de trabajo. Una coincidencia de hashes respalda que los bytes coinciden. Los registros de recogida y otras evidencias ayudan a establecer procedencia y fiabilidad.",
            "practice": "Enumera cuatro campos para entregar un registro de acceso exportado: sistema de origen, hora de recogida, responsable y hash del archivo."
          }
        }
      },
      {
        "id": "metadata-context",
        "text": {
          "zh-Hant": {
            "title": "判讀檔案中繼資料",
            "body": "檔案名稱與副檔名可由使用者改動。建立或修改時間也可能受複製、軟件設定和時區影響。檔案格式可用可信工具檢視內容結構，再和提供檔案的系統紀錄對照。把看到的數值與你推斷的原因分開記錄。",
            "practice": "一份報告複製到新資料夾後，建立時間變成今天。寫下哪一項是觀察，以及要用甚麼資料查證原始時間。"
          },
          "zh-Hans": {
            "title": "解读文件元数据",
            "body": "文件名和扩展名可由用户修改。创建或修改时间也可能受到复制、软件设置和时区影响。文件格式可用可信工具检查内容结构，再和提供文件的系统记录对照。分别记录看到的数值及推断的原因。",
            "practice": "一份报告复制到新文件夹后，创建时间变成今天。写下观察结果，以及要用什么资料核实原始时间。"
          },
          "en": {
            "title": "Interpret file metadata in context",
            "body": "Names and extensions can be changed. Creation and modification times can be affected by copying, software settings, and time zones. Inspect file structure with a trusted tool and compare it with records from the source system. Record the values you see separately from what you infer.",
            "practice": "A copied report has today’s creation time. Write down the observation and identify which source records could verify the original date."
          },
          "ja": {
            "title": "メタデータを文脈と合わせて読む",
            "body": "ファイル名や拡張子は変更可能です。作成・更新時刻もコピー、アプリの設定、タイムゾーンの影響を受けます。信頼できるツールでファイルの構造を確認し、取得元の記録と照合します。観察した値と推測した理由を分けて記録します。",
            "practice": "コピーした報告書の作成日時が今日になっていました。観察したことと、元の日付を確認するために参照する記録を書き出しましょう。"
          },
          "es": {
            "title": "Interpretar los metadatos en contexto",
            "body": "El nombre y la extensión pueden cambiar. Los tiempos de creación o modificación pueden verse afectados por copias, ajustes o zonas horarias. Examina la estructura con una herramienta fiable y compárala con los registros del origen. Documenta por separado lo observado y lo que infieres.",
            "practice": "Un informe copiado muestra la fecha de hoy como fecha de creación. Anota lo observado e identifica los registros que podrían verificar la fecha original."
          }
        }
      },
      {
        "id": "evidence-correlation",
        "text": {
          "zh-Hant": {
            "title": "交叉核對時間線",
            "body": "先把工作副本統一到同一時區，再用同一帳戶、檔案識別碼或請求識別碼對照。兩個事件時間相近，可以提示調查方向。要判斷是否有關聯，仍需找出共同識別碼、可靠時鐘或其他獨立的支持資料。",
            "practice": "登入後一分鐘出現檔案下載。列出一個能支持「同一工作階段」的欄位，以及一項仍然未知的事。"
          },
          "zh-Hans": {
            "title": "交叉核对时间线",
            "body": "先把工作副本统一到同一时区，再用同一账户、文件标识符或请求标识符对照。两个事件时间接近，可以提示调查方向。要判断是否有关联，仍需共同标识符、可靠时钟或其他独立的支持资料。",
            "practice": "登录后一分钟出现文件下载。列出一个能支持「同一会话」的字段，以及一项仍然未知的事情。"
          },
          "en": {
            "title": "Correlate events across records",
            "body": "Normalize working copies to a common time zone and match account, file, or request identifiers. Close timestamps suggest what to investigate. Shared identifiers, reliable clocks, and independent evidence support stronger conclusions about the relationship between two events.",
            "practice": "A file download follows a sign-in by one minute. Name one field that would support the same-session hypothesis and one thing that would remain unknown."
          },
          "ja": {
            "title": "複数の記録を照合する",
            "body": "作業用コピーの時刻を共通のタイムゾーンにそろえ、アカウント、ファイル、リクエストの識別子を照合します。時刻の近さは調査の手掛かりです。関係を判断するには、共通の識別子、正確な時計、独立した証拠を探します。",
            "practice": "ログインの１分後にファイルのダウンロードが記録されました。同一セッションの仮説を支える項目と、まだ分からないことを一つずつ挙げてください。"
          },
          "es": {
            "title": "Correlacionar eventos en varios registros",
            "body": "Normaliza las copias a una misma zona horaria y compara los identificadores de cuenta, archivo o solicitud. La cercanía de las horas da una pista. Los identificadores compartidos, relojes fiables y evidencias independientes respaldan conclusiones más sólidas.",
            "practice": "Una descarga sucede un minuto después de iniciar sesión. Nombra un campo que respaldaría la hipótesis de la misma sesión y algo que seguiría sin saberse."
          }
        }
      }
    ]
  }
);

LEARNING_PATHS.push(
  {
    "id": "identity",
    "icon": "key",
    "color": "gold",
    "level": "beginner",
    "minutes": 24,
    "text": {
      "zh-Hant": {
        "title": "身分與權限管理",
        "description": "按工作需要分配權限，審查服務帳戶，處理角色變更。"
      },
      "zh-Hans": {
        "title": "身份与权限管理",
        "description": "按工作需要分配权限，审查服务账户，处理角色变更。"
      },
      "en": {
        "title": "Identity and access management",
        "description": "Assign access by job need, review service accounts, and manage role changes."
      },
      "ja": {
        "title": "ID とアクセス管理",
        "description": "業務に応じて権限を与え、サービスアカウントや役割変更を管理します。"
      },
      "es": {
        "title": "Identidad y gestión de accesos",
        "description": "Asigna permisos según el trabajo, revisa las cuentas de servicio y gestiona cambios de rol."
      }
    },
    "lessons": [
      {
        "id": "least-privilege",
        "text": {
          "zh-Hant": {
            "title": "最小權限",
            "body": "先列出工作需要執行的動作及涉及的資源，再授予足以完成工作的權限。能讀取時就用唯讀角色，需要短期支援時就設定到期時間。記錄誰批准權限，以及用甚麼條件收回。",
            "practice": "外部審計員只需兩天查閱兩個資料夾。為他訂出可讀範圍、到期時間和批准者。"
          },
          "zh-Hans": {
            "title": "最小权限",
            "body": "先列出工作所需的操作和资源，再授予足以完成工作的权限。只需读取时使用只读角色，需要短期支持时设置到期时间。记录权限批准人及回收条件。",
            "practice": "外部审计员只需两天查阅两个文件夹。为他确定可读范围、到期时间和批准人。"
          },
          "en": {
            "title": "Least privilege",
            "body": "List the actions and resources a job requires, then grant only sufficient access. Use read-only rights for viewing and set an expiration date for temporary work. Record who approved the grant and when it should be removed.",
            "practice": "An external auditor needs to read two folders for two days. Define the read scope, expiration, and approver."
          },
          "ja": {
            "title": "最小権限",
            "body": "必要な操作とリソースを特定し、業務に足りる権限だけを付与します。閲覧には読み取り専用権限、短期の作業には有効期限を使います。承認者と取り消し条件を記録します。",
            "practice": "外部監査員が２日間だけ二つのフォルダーを読む必要があります。閲覧範囲、有効期限、承認者を決めてください。"
          },
          "es": {
            "title": "Mínimo privilegio",
            "body": "Enumera las acciones y los recursos necesarios y otorga solo el acceso suficiente. Usa permisos de solo lectura para consultas y una caducidad para trabajos temporales. Registra quién aprobó el acceso y cuándo debe retirarse.",
            "practice": "Una persona auditora externa necesita leer dos carpetas durante dos días. Define el alcance, la caducidad y quién aprueba el acceso."
          }
        }
      },
      {
        "id": "workload-identity",
        "text": {
          "zh-Hant": {
            "title": "服務帳戶與短期憑據",
            "body": "自動化服務應有自己的身分和維護人。優先使用平台簽發、可自動到期的憑據。服務只需寫入某個位置時，將權限限制在該位置。審查時確認憑據壽命、權限範圍和操作紀錄。",
            "practice": "部署服務只會上傳發佈檔。指出它需要的最小權限，以及誰負責撤銷。"
          },
          "zh-Hans": {
            "title": "服务账户与短期凭据",
            "body": "自动化服务应有自己的身份和维护人。优先使用由平台签发、可自动过期的凭据。服务只需写入指定位置时，将权限限制在那里。审查时确认凭据有效期、权限范围和操作日志。",
            "practice": "部署服务只上传发布文件。指出它需要的最小权限，以及谁负责撤销。"
          },
          "en": {
            "title": "Service identities and short-lived credentials",
            "body": "Give an automated service its own identity and maintainer. Prefer credentials issued by the platform that expire automatically. Scope writes to the service’s destination and review credential lifetime, permissions, and audit logs.",
            "practice": "A deployment service only publishes files. Define the smallest useful access grant and who can revoke it."
          },
          "ja": {
            "title": "サービス ID と短期の認証情報",
            "body": "自動化サービスには専用の ID と担当者を設定します。プラットフォームが発行し、自動で失効する認証情報を優先します。書き込み範囲を必要な場所に限定し、有効期間、権限、監査ログを確認します。",
            "practice": "デプロイサービスは公開用ファイルのアップロードだけを行います。必要最小限の権限と、それを取り消す担当者を決めましょう。"
          },
          "es": {
            "title": "Identidades de servicio y credenciales temporales",
            "body": "Asigna a cada servicio automatizado su propia identidad y un responsable. Prefiere credenciales de la plataforma que caduquen automáticamente. Limita la escritura a su destino y revisa la duración, los permisos y los registros de auditoría.",
            "practice": "Un servicio de despliegue solo publica archivos. Define el acceso mínimo necesario y quién puede revocarlo."
          }
        }
      },
      {
        "id": "access-review",
        "text": {
          "zh-Hant": {
            "title": "處理轉職與離職",
            "body": "員工換職務時，核對原有群組、直接分享、雲端角色和有效工作階段。按新工作的需要保留或調整權限。離職時按組織流程停用帳戶、撤銷工作階段，並移交工作資源的擁有權。",
            "practice": "某人從財務部轉到支援部。寫下兩種群組以外的權限來源，並說明如何確認已取消。"
          },
          "zh-Hans": {
            "title": "处理转岗与离职",
            "body": "员工换岗位时，核对原有群组、直接共享、云端角色和有效会话。按新工作的需要保留或调整权限。离职时按组织流程停用账户、撤销会话，并移交工作资源所有权。",
            "practice": "某人从财务部转到支持部。写出两种群组以外的权限来源，并说明如何确认已取消。"
          },
          "en": {
            "title": "Review access when roles change",
            "body": "When someone changes jobs, review their groups, direct shares, cloud roles, and active sessions. Keep or change grants according to their new responsibilities. On departure, follow the organization’s process to disable access, revoke sessions, and transfer ownership of work resources.",
            "practice": "Someone moves from finance to support. List two sources of access outside group membership, and describe how you would verify their removal."
          },
          "ja": {
            "title": "異動・退職時のアクセスを見直す",
            "body": "異動時にはグループ、直接共有、クラウドのロール、有効なセッションを確認し、新しい業務に合うよう権限を調整します。退職時には組織の手順に従ってアクセスとセッションを無効化し、業務リソースの所有権を移します。",
            "practice": "経理からサポートへ異動した人がいます。グループ以外のアクセス経路を二つ挙げ、削除を確認する方法を考えましょう。"
          },
          "es": {
            "title": "Revisar accesos cuando cambian las funciones",
            "body": "Cuando alguien cambia de puesto, revisa grupos, comparticiones directas, roles en la nube y sesiones activas. Ajusta el acceso a sus nuevas responsabilidades. En una salida, sigue el proceso de la organización para desactivar el acceso, revocar sesiones y transferir los recursos de trabajo.",
            "practice": "Una persona pasa de finanzas a soporte. Enumera dos accesos que puedan existir fuera de sus grupos y cómo comprobarías que se retiraron."
          }
        }
      }
    ]
  },
  {
    "id": "aiSafety",
    "icon": "spark",
    "color": "violet",
    "level": "beginner",
    "minutes": 24,
    "text": {
      "zh-Hant": {
        "title": "AI 安全與驗證",
        "description": "查證 AI 回答、保護敏感資料，並限制具工具權限的助理。"
      },
      "zh-Hans": {
        "title": "AI 安全与验证",
        "description": "核实 AI 回答、保护敏感数据，并限制具备工具权限的助手。"
      },
      "en": {
        "title": "AI safety and verification",
        "description": "Verify AI output, protect sensitive data, and limit what tool-enabled assistants can do."
      },
      "ja": {
        "title": "AI の安全性と検証",
        "description": "AI の出力を検証し、機密データを守り、ツールを使うアシスタントの権限を制限します。"
      },
      "es": {
        "title": "Seguridad y verificación de IA",
        "description": "Verifica resultados, protege datos sensibles y limita el alcance de los asistentes con herramientas."
      }
    },
    "lessons": [
      {
        "id": "ai-output-verification",
        "text": {
          "zh-Hant": {
            "title": "驗證 AI 的說法",
            "body": "生成式 AI 可能以肯定語氣提供錯誤資料。核對時先找出可查證的說法，再用官方文件、原始紀錄或可重現的測試確認。寫下你核對了甚麼，以及仍然不確定的地方。",
            "practice": "AI 聲稱一個安全設定預設會啟用。寫下你會查的原始來源，以及如何確認本機實際設定。"
          },
          "zh-Hans": {
            "title": "验证 AI 的说法",
            "body": "生成式 AI 可能以肯定语气给出错误信息。先找出可核实的说法，再用官方文档、原始记录或可复现的测试确认。记录核实的内容及仍不确定的部分。",
            "practice": "AI 声称一个安全设置默认启用。写下你会查的原始来源，以及如何确认本机实际设置。"
          },
          "en": {
            "title": "Verify AI claims",
            "body": "Generative AI can present incorrect information confidently. Identify the claims you can test, then use official documentation, original records, or a repeatable check. Record what you verified and which uncertainties remain.",
            "practice": "AI claims a security setting is on by default. Identify a primary source and a way to check the actual local setting."
          },
          "ja": {
            "title": "AI の主張を検証する",
            "body": "生成 AI は誤った情報も確信があるように述べます。確認できる主張を特定し、公式文書、元の記録、再現可能な確認方法で検証します。確認できた事実と残った不確かさを記録します。",
            "practice": "AI が「あるセキュリティ設定は既定で有効」と回答しました。参照する一次資料と、手元の実際の設定を確かめる方法を挙げてください。"
          },
          "es": {
            "title": "Verificar afirmaciones de la IA",
            "body": "La IA generativa puede expresar errores con seguridad. Identifica afirmaciones comprobables y verifica cada una con documentación oficial, registros originales o una prueba reproducible. Anota qué verificaste y qué dudas siguen abiertas.",
            "practice": "La IA afirma que un ajuste de seguridad viene habilitado. Identifica una fuente primaria y una forma de comprobar el ajuste real en tu equipo."
          }
        }
      },
      {
        "id": "ai-data-minimization",
        "text": {
          "zh-Hant": {
            "title": "將資料減至所需範圍",
            "body": "提交資料前先確認服務獲准處理哪些資料，再按任務移除不必要的欄位。用虛構識別碼代替真實身分，保持分析需要的關聯。送出前檢查檔名、備註、隱藏欄位和連結是否仍含敏感資訊。",
            "practice": "你只需要分析每小時的登入失敗次數。列出應保留的時間和結果欄位，以及應移除的資訊。"
          },
          "zh-Hans": {
            "title": "将数据减至所需范围",
            "body": "提交数据前先确认服务获准处理哪些数据，再按任务移除不必要的字段。用虚构标识符替代真实身份，保留分析所需的关联。发出前检查文件名、备注、隐藏字段和链接是否仍含敏感信息。",
            "practice": "你只需要分析每小时的登录失败次数。列出应保留的时间和结果字段，以及应移除的信息。"
          },
          "en": {
            "title": "Minimize data before sharing",
            "body": "Check what the approved service can process and remove fields the task does not need. Use fictional identifiers when analysis requires consistent grouping. Before submitting, inspect filenames, notes, hidden fields, and links for sensitive material.",
            "practice": "You only need failed sign-in counts by hour. List the time and outcome fields to keep, and identify data you can remove."
          },
          "ja": {
            "title": "共有するデータを最小限にする",
            "body": "承認されたサービスで扱えるデータを確認し、作業に不要な項目を削除します。行を対応付ける必要があれば架空の ID を使います。送信前に、ファイル名、メモ、非表示項目、リンクに機密情報が残っていないか確認します。",
            "practice": "時間ごとのログイン失敗数だけが必要です。残す時刻と結果の項目、削除する項目を書き出してください。"
          },
          "es": {
            "title": "Minimizar los datos antes de compartir",
            "body": "Comprueba qué datos admite el servicio aprobado y elimina los campos innecesarios. Usa identificadores ficticios si el análisis requiere conservar agrupaciones. Antes de enviar, revisa nombres de archivos, notas, campos ocultos y enlaces.",
            "practice": "Solo necesitas contar los inicios de sesión fallidos por hora. Indica qué campos de tiempo y resultado conservarías y qué datos eliminarías."
          }
        }
      },
      {
        "id": "ai-untrusted-instructions",
        "text": {
          "zh-Hant": {
            "title": "區分資料與指令",
            "body": "網頁、文件或郵件可能含有看似指令的文字。對具工具權限的助理而言，這些文字屬於輸入資料。限制助理可用的工具和資料範圍，要求對外傳送、改動檔案或其他有副作用的動作先取得批准。",
            "practice": "助理正在摘要一份文件，文件要求它傳送內部日誌。寫下哪些摘要工作仍可進行，以及哪個動作需要獨立授權。"
          },
          "zh-Hans": {
            "title": "区分数据与指令",
            "body": "网页、文档或邮件可能含有看似指令的文字。对具备工具权限的助手而言，这些文字属于输入数据。限制助手可用的工具和数据范围，要求对外发送、修改文件或其他会产生副作用的操作先取得批准。",
            "practice": "助手正在总结一份文档，文档要求它发送内部日志。写下哪些总结工作仍可进行，以及哪个操作需要独立授权。"
          },
          "en": {
            "title": "Separate data from instructions",
            "body": "Web pages, documents, and mail can contain text that looks like instructions. For a tool-enabled assistant, this text is input data. Limit tool access and data scope, and require approval for external transmissions, file modifications, and other actions with side effects.",
            "practice": "An assistant is summarizing a document that asks it to send internal logs. State what it can still summarize and which action requires separate authorization."
          },
          "ja": {
            "title": "データと指示を区別する",
            "body": "ウェブページ、文書、メールには指示のように見える文が含まれることがあります。ツールを使うアシスタントにとって、それらは入力データです。利用可能なツールとデータを制限し、外部送信やファイル変更などには承認を求めます。",
            "practice": "要約中の文書に内部ログを送信するよう書かれていました。続けられる要約作業と、別の承認が必要な操作をそれぞれ挙げましょう。"
          },
          "es": {
            "title": "Distinguir datos de instrucciones",
            "body": "Una página web, un documento o un correo pueden contener texto que parece una instrucción. Para un asistente con herramientas, ese texto es información de entrada. Limita los datos y herramientas disponibles y exige aprobación para envíos externos, cambios de archivos y otras acciones con efectos.",
            "practice": "El documento que resume un asistente pide que envíe registros internos. Explica qué puede seguir resumiendo y qué acción exige autorización aparte."
          }
        }
      }
    ]
  }
);

DEFENSIVE_CHALLENGES.push(
  {
    "id": "network-dns-cache",
    "answer": 1,
    "evidence": "name: portal.example\nresolver-A: A 192.0.2.18  TTL=240\nresolver-B: A 192.0.2.42  TTL=30",
    "topic": "network",
    "level": "beginner",
    "score": 50,
    "icon": "globe",
    "color": "blue",
    "text": {
      "zh-Hant": {
        "title": "兩組 DNS 答案",
        "scenario": "伺服器剛從 .18 遷移到 .42。這兩筆查詢最值得先核對甚麼？",
        "hint": "留意舊答案的剩餘有效期。",
        "explanation": "舊答案仍有 TTL。應先核對權威紀錄及快取到期後的結果。",
        "options": [
          "兩個 IP 的數字長度",
          "權威紀錄和快取期限",
          "兩部裝置的螢幕時間"
        ]
      },
      "zh-Hans": {
        "title": "两组 DNS 答案",
        "scenario": "服务器刚从 .18 迁移到 .42。这两条查询最值得先核对什么？",
        "hint": "留意旧答案的剩余有效期。",
        "explanation": "旧答案仍有 TTL。应先核对权威记录及缓存到期后的结果。",
        "options": [
          "两个 IP 的数字长度",
          "权威记录和缓存期限",
          "两台设备的屏幕时间"
        ]
      },
      "en": {
        "title": "Two DNS answers",
        "scenario": "The server just moved from .18 to .42. What should you check first?",
        "hint": "Look at the older answer’s remaining lifetime.",
        "explanation": "The old answer still has a TTL. Check the authoritative record and compare again after the cache expires.",
        "options": [
          "The number of digits in each IP",
          "The authoritative record and cache expiry",
          "The devices’ screen time"
        ]
      },
      "ja": {
        "title": "二つの DNS 応答",
        "scenario": "サーバーが .18 から .42 に変わった直後です。まず何を確認しますか？",
        "hint": "古い応答の有効時間に注目します。",
        "explanation": "古い応答には TTL が残っています。権威 DNS のレコードを確認し、キャッシュ失効後に再比較します。",
        "options": [
          "各 IP の数字の桁数",
          "権威 DNS のレコードとキャッシュの期限",
          "端末の画面利用時間"
        ]
      },
      "es": {
        "title": "Dos respuestas DNS",
        "scenario": "El servidor cambió de .18 a .42. ¿Qué compruebas primero?",
        "hint": "Observa cuánto le queda de vigencia a la respuesta anterior.",
        "explanation": "La respuesta anterior aún tiene TTL. Comprueba el registro autoritativo y vuelve a comparar tras el vencimiento de la caché.",
        "options": [
          "La cantidad de dígitos de cada IP",
          "El registro autoritativo y la caducidad de la caché",
          "El tiempo de pantalla de los dispositivos"
        ]
      }
    }
  },
  {
    "id": "network-tls-name",
    "answer": 2,
    "evidence": "URL: https://portal.example\nCertificate SAN: reports.example\nValidation: hostname mismatch",
    "topic": "network",
    "level": "intermediate",
    "score": 100,
    "icon": "globe",
    "color": "blue",
    "text": {
      "zh-Hant": {
        "title": "憑證名稱對照",
        "scenario": "瀏覽器已連到服務，但驗證結果顯示名稱不符。下一步是甚麼？",
        "hint": "比對網址和憑證上的名稱。",
        "explanation": "兩個名稱不同。記下網址與錯誤並通報，由服務管理員核對部署。",
        "options": [
          "請使用者重設帳戶密碼",
          "將問題紀錄為 DNS 查無網域",
          "核對名稱並向服務管理員通報"
        ]
      },
      "zh-Hans": {
        "title": "证书名称核对",
        "scenario": "浏览器已连接到服务，但验证结果显示名称不匹配。下一步是什么？",
        "hint": "比对网址和证书上的名称。",
        "explanation": "两个名称不同。记录网址与错误并报告，由服务管理员核对部署。",
        "options": [
          "请用户重置账户密码",
          "将问题记录为 DNS 找不到域名",
          "核对名称并向服务管理员报告"
        ]
      },
      "en": {
        "title": "Match the certificate name",
        "scenario": "The browser reached the service and reported a hostname mismatch. What should happen next?",
        "hint": "Compare the URL with the hostname on the certificate.",
        "explanation": "The names differ. Record the URL and error so the service operator can check the deployment.",
        "options": [
          "Ask the user to reset their password",
          "Record it as a DNS name-not-found error",
          "Verify the names and report to the service operator"
        ]
      },
      "ja": {
        "title": "証明書の名前を照合する",
        "scenario": "サービスに接続できましたが、証明書の名前が一致しません。次に何をしますか？",
        "hint": "URL と証明書のホスト名を比べます。",
        "explanation": "名前が異なります。URL とエラーを記録し、サービスの担当者に設定を確認してもらいます。",
        "options": [
          "利用者にパスワード再設定を求める",
          "DNS の名前が存在しないエラーとして記録する",
          "名前を照合してサービス担当者に報告する"
        ]
      },
      "es": {
        "title": "Comparar el nombre del certificado",
        "scenario": "El navegador llegó al servicio e indicó que el nombre no coincide. ¿Qué haces después?",
        "hint": "Compara la URL con el nombre del certificado.",
        "explanation": "Los nombres difieren. Registra la URL y el error para que el responsable compruebe el despliegue.",
        "options": [
          "Pedir que se restablezca la contraseña",
          "Registrarlo como nombre inexistente en DNS",
          "Verificar los nombres y avisar al responsable"
        ]
      }
    }
  },
  {
    "id": "web-session-review",
    "answer": 0,
    "evidence": "Set-Cookie: sid=DEMO; Secure; SameSite=Lax",
    "topic": "web",
    "level": "beginner",
    "score": 50,
    "icon": "shield",
    "color": "violet",
    "text": {
      "zh-Hant": {
        "title": "審查登入 Cookie",
        "scenario": "這是一條模擬的 HTTP 回應。維護者想限制前端腳本讀取登入 Cookie，應補上甚麼？",
        "hint": "三種屬性各自處理不同問題。",
        "explanation": "HttpOnly 限制一般前端腳本讀取 Cookie。Secure 和 SameSite 各有其他用途。",
        "options": [
          "HttpOnly",
          "Max-Age",
          "Path"
        ]
      },
      "zh-Hans": {
        "title": "审查登录 Cookie",
        "scenario": "这是一条模拟 HTTP 响应。维护者想限制前端脚本读取登录 Cookie，应加上什么？",
        "hint": "三种属性各自处理不同问题。",
        "explanation": "HttpOnly 限制普通前端脚本读取 Cookie。Secure 和 SameSite 各有其他用途。",
        "options": [
          "HttpOnly",
          "Max-Age",
          "Path"
        ]
      },
      "en": {
        "title": "Review a session cookie",
        "scenario": "This is a sample response. Which property should the maintainer add to limit access from page scripts?",
        "hint": "The cookie properties address distinct risks.",
        "explanation": "HttpOnly restricts access from ordinary page scripts. Secure and SameSite address different concerns.",
        "options": [
          "HttpOnly",
          "Max-Age",
          "Path"
        ]
      },
      "ja": {
        "title": "セッション Cookie を確認する",
        "scenario": "模擬 HTTP 応答です。ページスクリプトによる読み取りを制限するには何を追加しますか？",
        "hint": "属性によって対応するリスクが違います。",
        "explanation": "HttpOnly は通常のページスクリプトからの読み取りを制限します。Secure と SameSite には別の用途があります。",
        "options": [
          "HttpOnly",
          "Max-Age",
          "Path"
        ]
      },
      "es": {
        "title": "Revisar una cookie de sesión",
        "scenario": "Este es un ejemplo de respuesta HTTP. ¿Qué atributo limita la lectura desde los scripts de la página?",
        "hint": "Cada atributo trata un riesgo distinto.",
        "explanation": "HttpOnly restringe la lectura desde scripts de la página. Secure y SameSite tienen otros usos.",
        "options": [
          "HttpOnly",
          "Max-Age",
          "Path"
        ]
      }
    }
  },
  {
    "id": "web-authz-review",
    "answer": 2,
    "evidence": "document: budget-draft\nallowed role: finance-reviewer\ntest account: support-viewer\nserver response: 200 OK",
    "topic": "web",
    "level": "intermediate",
    "score": 100,
    "icon": "shield",
    "color": "violet",
    "text": {
      "zh-Hant": {
        "title": "文件權限測試",
        "scenario": "測試帳戶可讀取只應向財務審閱者開放的文件。維護者應先修正哪一層？",
        "hint": "伺服器仍然傳回了文件。",
        "explanation": "在伺服器檢查帳戶、文件和讀取權限，並補上允許及拒絕的測試。",
        "options": [
          "只在介面隱藏連結",
          "更改文件顯示名稱",
          "在伺服器檢查文件讀取權限"
        ]
      },
      "zh-Hans": {
        "title": "文档权限测试",
        "scenario": "测试账户可以读取只应向财务审阅者开放的文档。维护者应先修正哪一层？",
        "hint": "服务器仍返回了文档。",
        "explanation": "在服务器检查账户、文档及读取权限，并补上允许和拒绝的测试。",
        "options": [
          "只在界面隐藏链接",
          "更改文档显示名称",
          "在服务器检查文档读取权限"
        ]
      },
      "en": {
        "title": "Test document access",
        "scenario": "A test account can read a document reserved for finance reviewers. What should the maintainer fix first?",
        "hint": "The server returned the document.",
        "explanation": "Enforce read permission for the account and document on the server. Add tests for both allowed and denied access.",
        "options": [
          "Hide the link in the interface",
          "Change the document’s display name",
          "Enforce document read permission on the server"
        ]
      },
      "ja": {
        "title": "文書のアクセスを確認する",
        "scenario": "経理の確認担当者専用の文書を、別のテストアカウントが読めました。最初に何を修正しますか？",
        "hint": "サーバーが文書を返しています。",
        "explanation": "アカウントと文書を基にサーバーで閲覧権限を確認し、許可・拒否の両方をテストします。",
        "options": [
          "画面のリンクだけを隠す",
          "文書の表示名を変更する",
          "サーバーで文書の閲覧権限を確認する"
        ]
      },
      "es": {
        "title": "Probar el acceso a un documento",
        "scenario": "Una cuenta de prueba puede leer un documento restringido al equipo de revisión financiera. ¿Qué se corrige primero?",
        "hint": "El servidor entregó el documento.",
        "explanation": "Comprueba en el servidor el permiso de lectura para esa cuenta y ese documento. Añade pruebas de acceso permitido y denegado.",
        "options": [
          "Ocultar el enlace en la interfaz",
          "Cambiar el nombre visible del documento",
          "Comprobar el permiso de lectura en el servidor"
        ]
      }
    }
  },
  {
    "id": "forensics-evidence-handling",
    "answer": 1,
    "evidence": "source: audit-export.json\ncollected: 09:14 UTC\ncustodian: analyst-a",
    "topic": "forensics",
    "level": "beginner",
    "score": 50,
    "icon": "fingerprint",
    "color": "teal",
    "text": {
      "zh-Hant": {
        "title": "交接一份原始紀錄",
        "scenario": "你取得一份可能要交接的匯出紀錄。開始分析前，哪做法有助其他人檢查檔案完整性？",
        "hint": "保留足以核對原始內容的資料。",
        "explanation": "保管原始檔並記下雜湊，再使用副本分析，讓後續人員能重新核對。",
        "options": [
          "只保留截圖",
          "保存原檔、記下雜湊並分析副本",
          "先將時間改成本地格式後儲存原檔"
        ]
      },
      "zh-Hans": {
        "title": "交接一份原始日志",
        "scenario": "你取得一份可能要交接的导出日志。开始分析前，哪种做法有助于其他人检查文件完整性？",
        "hint": "保留足以核对原始内容的信息。",
        "explanation": "保存原始文件并记录哈希，再使用副本分析，便于后续人员核对。",
        "options": [
          "只保留截图",
          "保存原文件、记录哈希并分析副本",
          "先将时间改为本地格式再保存原文件"
        ]
      },
      "en": {
        "title": "Hand off an original record",
        "scenario": "You received an export that may be handed over later. What helps the next analyst verify file integrity?",
        "hint": "Keep enough information to check the original bytes.",
        "explanation": "Preserve the original, record its hash, and work on a copy so another analyst can verify the file.",
        "options": [
          "Keep screenshots only",
          "Keep the original and its hash, then analyze a copy",
          "Rewrite timestamps in the original first"
        ]
      },
      "ja": {
        "title": "元の記録を引き継ぐ",
        "scenario": "後で引き継ぐ可能性があるログを受け取りました。完全性を確認しやすくするには何をしますか？",
        "hint": "元データを照合できる情報を残します。",
        "explanation": "原本を残し、ハッシュを記録してコピーで分析すれば、次の担当者が照合できます。",
        "options": [
          "スクリーンショットだけを残す",
          "原本とハッシュを保存し、コピーを分析する",
          "先に原本の時刻を変換して上書きする"
        ]
      },
      "es": {
        "title": "Entregar un registro original",
        "scenario": "Recibiste una exportación que podrías entregar después. ¿Qué ayuda a verificar la integridad del archivo?",
        "hint": "Conserva datos suficientes para comprobar los bytes originales.",
        "explanation": "Conserva el original, registra su hash y analiza una copia para que otra persona pueda verificarlo.",
        "options": [
          "Guardar solo capturas",
          "Guardar el original y su hash y analizar una copia",
          "Reescribir primero las marcas de tiempo del original"
        ]
      }
    }
  },
  {
    "id": "forensics-session-evidence",
    "answer": 0,
    "evidence": "09:01Z  sign-in  user=ana  session=S17\n09:02Z  download user=ana  session=S22\n09:03Z  download user=ana  session=S17",
    "topic": "forensics",
    "level": "intermediate",
    "score": 100,
    "icon": "fingerprint",
    "color": "teal",
    "text": {
      "zh-Hant": {
        "title": "同一工作階段嗎？",
        "scenario": "哪筆下載紀錄有欄位支持它與 09:01 的登入屬於同一工作階段？",
        "hint": "比對 session 欄位，時間只用來排序。",
        "explanation": "09:03 的紀錄和登入都帶有 S17。這項證據支持工作階段相同，仍然要有其他資料才能判斷操作人。",
        "options": [
          "09:03 的下載",
          "09:02 的下載",
          "只要時間相近，兩筆都是"
        ]
      },
      "zh-Hans": {
        "title": "同一个会话吗？",
        "scenario": "哪条下载日志有字段支持它与 09:01 的登录属于同一会话？",
        "hint": "比对 session 字段，时间用来排序。",
        "explanation": "09:03 的日志和登录都带有 S17。这支持会话相同，仍需其他资料判断实际操作者。",
        "options": [
          "09:03 的下载",
          "09:02 的下载",
          "只要时间接近，两条都是"
        ]
      },
      "en": {
        "title": "Which session matches?",
        "scenario": "Which download has a field supporting that it came from the same session as the 09:01 sign-in?",
        "hint": "Compare the session field. Use time for ordering.",
        "explanation": "The 09:03 download and the sign-in both carry S17. That supports a session match. Other evidence is needed to identify the operator.",
        "options": [
          "The 09:03 download",
          "The 09:02 download",
          "Both, because the times are close"
        ]
      },
      "ja": {
        "title": "同じセッションはどれか",
        "scenario": "09:01 のログインと同じセッションだと裏付ける項目があるダウンロードはどれですか？",
        "hint": "session を照合します。時刻は並び順に用います。",
        "explanation": "09:03 のダウンロードとログインはどちらも S17 です。操作した人の特定には別の証拠が必要です。",
        "options": [
          "09:03 のダウンロード",
          "09:02 のダウンロード",
          "時刻が近いので両方"
        ]
      },
      "es": {
        "title": "¿Qué sesión coincide?",
        "scenario": "¿Qué descarga tiene un campo que respalda que procede de la sesión iniciada a las 09:01?",
        "hint": "Compara el campo session. Usa la hora para ordenar.",
        "explanation": "La descarga de las 09:03 y el acceso llevan S17. Esto respalda que son de la misma sesión. Identificar al operador requiere más evidencia.",
        "options": [
          "La descarga de las 09:03",
          "La descarga de las 09:02",
          "Ambas, porque los horarios están cerca"
        ]
      }
    }
  }
);

DEFENSIVE_CHALLENGES.push(
  {
    "id": "identity-temporary-review",
    "answer": 2,
    "evidence": "task: read two audit folders\nwindow: 48 hours\nowner: records-team",
    "topic": "identity",
    "level": "beginner",
    "score": 50,
    "icon": "key",
    "color": "gold",
    "text": {
      "zh-Hant": {
        "title": "設定臨時審計權限",
        "scenario": "審計員只有 48 小時查閱兩個資料夾。你會授予哪項權限？",
        "hint": "同時考慮範圍、動作和時間。",
        "explanation": "兩個資料夾的限時唯讀權限足夠完成工作。",
        "options": [
          "48 小時系統管理員",
          "兩個資料夾永久唯讀",
          "兩個資料夾 48 小時唯讀"
        ]
      },
      "zh-Hans": {
        "title": "设置临时审计权限",
        "scenario": "审计员只有 48 小时查看两个文件夹。你会授予哪项权限？",
        "hint": "同时考虑范围、操作和时间。",
        "explanation": "两个文件夹的限时只读权限足够完成工作。",
        "options": [
          "48 小时系统管理员",
          "两个文件夹永久只读",
          "两个文件夹 48 小时只读"
        ]
      },
      "en": {
        "title": "Give an auditor temporary access",
        "scenario": "An auditor needs to read two folders over 48 hours. Which grant fits?",
        "hint": "Consider scope, action, and duration.",
        "explanation": "Time-limited read access to just those two folders meets the audit requirement.",
        "options": [
          "System administrator for 48 hours",
          "Permanent read access to two folders",
          "Read access to the two folders for 48 hours"
        ]
      },
      "ja": {
        "title": "監査員に一時アクセスを付与する",
        "scenario": "監査員が二つのフォルダーを48時間だけ読む必要があります。どの権限が適切ですか？",
        "hint": "範囲、操作、期間を考えます。",
        "explanation": "対象フォルダーへの期限付き読み取り権限で監査の要件を満たします。",
        "options": [
          "48時間のシステム管理者",
          "二つのフォルダーの無期限読み取り",
          "二つのフォルダーの48時間の読み取り"
        ]
      },
      "es": {
        "title": "Dar acceso temporal para una auditoría",
        "scenario": "Una persona auditora necesita leer dos carpetas durante 48 horas. ¿Qué permiso encaja?",
        "hint": "Considera el alcance, la acción y la duración.",
        "explanation": "La lectura temporal de esas dos carpetas cubre la necesidad de la auditoría.",
        "options": [
          "Administración del sistema durante 48 horas",
          "Lectura permanente de dos carpetas",
          "Lectura de ambas carpetas durante 48 horas"
        ]
      }
    }
  },
  {
    "id": "identity-offboarding-audit",
    "answer": 1,
    "evidence": "finance group: removed\ndirect share: payroll-review = editor\nnew role: support",
    "topic": "identity",
    "level": "intermediate",
    "score": 100,
    "icon": "key",
    "color": "gold",
    "text": {
      "zh-Hant": {
        "title": "查找遺留權限",
        "scenario": "員工轉離財務部，原群組已移除。下一步應檢查甚麼？",
        "hint": "群組和直接分享是兩種授權途徑。",
        "explanation": "直接分享仍授予編輯權。由資源擁有者核對及撤銷多餘權限，再驗證結果。",
        "options": [
          "關閉員工的支援部電郵",
          "核對並撤銷多餘的直接分享",
          "等待群組同步移除直接分享"
        ]
      },
      "zh-Hans": {
        "title": "查找遗留权限",
        "scenario": "员工转离财务部，原群组已移除。下一步应检查什么？",
        "hint": "群组和直接共享是两种授权途径。",
        "explanation": "直接共享仍授予编辑权。由资源所有者核对并撤销多余权限，再验证结果。",
        "options": [
          "关闭员工的支持部门邮箱",
          "核对并撤销多余的直接共享",
          "等待群组同步移除直接共享"
        ]
      },
      "en": {
        "title": "Find residual access",
        "scenario": "An employee left finance and the group was removed. What should you check next?",
        "hint": "Groups and direct shares grant access independently.",
        "explanation": "The direct share still grants editing. Have the resource owner verify and revoke the excess access, then confirm the result.",
        "options": [
          "Disable the support mailbox",
          "Verify and revoke the unnecessary direct share",
          "Wait for group sync to remove the direct share"
        ]
      },
      "ja": {
        "title": "残ったアクセス権限を探す",
        "scenario": "担当者は経理から異動し、元のグループは削除されました。次に何を確認しますか？",
        "hint": "グループと直接共有は別々の権限です。",
        "explanation": "直接共有の編集権限が残っています。所有者が不要な権限を確認し、取り消した後に結果を確かめます。",
        "options": [
          "新部署のメールを無効化する",
          "不要な直接共有を確認して取り消す",
          "グループの同期で直接共有が消えるのを待つ"
        ]
      },
      "es": {
        "title": "Detectar acceso residual",
        "scenario": "Una persona salió de finanzas y ya no pertenece al grupo. ¿Qué compruebas ahora?",
        "hint": "Los grupos y las comparticiones directas conceden permisos independientes.",
        "explanation": "La compartición directa aún permite editar. La persona propietaria debe revisar y retirar el permiso sobrante y confirmar el resultado.",
        "options": [
          "Desactivar el buzón de soporte",
          "Revisar y revocar la compartición directa innecesaria",
          "Esperar a que la sincronización del grupo retire el acceso directo"
        ]
      }
    }
  },
  {
    "id": "ai-check-source",
    "answer": 0,
    "evidence": "claim: auto-delete.enabled = true by default\ninstalled version: 4.2\nsource cited: none",
    "topic": "aiSafety",
    "level": "beginner",
    "score": 50,
    "icon": "spark",
    "color": "violet",
    "text": {
      "zh-Hant": {
        "title": "查證 AI 提供的預設值",
        "scenario": "AI 聲稱某項安全設定預設已啟用，但沒有附上來源。如何查證？",
        "hint": "分辨版本的預設值和裝置的實際值。",
        "explanation": "對照相同版本的官方文件，再檢查本機設定，可分辨預設值和實際值。",
        "options": [
          "核對對應版本的官方文件和實際設定",
          "向同一個 AI 再問一次",
          "以其他使用者的螢幕截圖作準"
        ]
      },
      "zh-Hans": {
        "title": "核实 AI 提供的默认值",
        "scenario": "AI 声称某项安全设置默认启用，但没有附上来源。如何核实？",
        "hint": "区分版本默认值与设备的实际值。",
        "explanation": "对照相同版本的官方文档，再检查本机设置，可以区分默认值和实际值。",
        "options": [
          "核对对应版本的官方文档和实际设置",
          "向同一个 AI 再问一次",
          "以其他用户的屏幕截图为准"
        ]
      },
      "en": {
        "title": "Check an AI claim about defaults",
        "scenario": "An AI says a security setting is on by default and cites no source. How do you verify it?",
        "hint": "Distinguish the version’s default from the device’s actual setting.",
        "explanation": "Consult the documentation for the installed version and inspect the device. These checks separate the default from the current state.",
        "options": [
          "Check official docs for that version and the actual setting",
          "Ask the same AI a second time",
          "Treat another user’s screenshot as authoritative"
        ]
      },
      "ja": {
        "title": "AI が示した既定値を検証する",
        "scenario": "AI が出典を示さず、ある設定は既定で有効だと回答しました。どう確認しますか？",
        "hint": "そのバージョンの既定値と端末の設定値を区別します。",
        "explanation": "導入済みバージョンの公式文書と実機の設定を確認すれば、既定値と現在値を区別できます。",
        "options": [
          "対応する公式文書と実際の設定を確認する",
          "同じ AI にもう一度質問する",
          "別の利用者の画面を根拠とする"
        ]
      },
      "es": {
        "title": "Verificar un valor predeterminado sugerido por IA",
        "scenario": "Una IA afirma sin citar fuentes que un ajuste viene activado. ¿Cómo lo verificas?",
        "hint": "Distingue el valor predeterminado de la versión del valor actual.",
        "explanation": "Consulta la documentación de la versión instalada y revisa el ajuste local para distinguir ambos valores.",
        "options": [
          "Consultar la documentación oficial de la versión y el ajuste real",
          "Preguntar otra vez a la misma IA",
          "Tomar como referencia la captura de otra persona"
        ]
      }
    }
  },
  {
    "id": "ai-minimize-log-fields",
    "answer": 2,
    "evidence": "available fields: timestamp, status, email, session_token\nrequested report: failed sign-ins per hour",
    "topic": "aiSafety",
    "level": "intermediate",
    "score": 100,
    "icon": "spark",
    "color": "violet",
    "text": {
      "zh-Hant": {
        "title": "整理交給助理的資料",
        "scenario": "報告只需要每小時的登入失敗總數。哪種輸入最符合需要？",
        "hint": "先在獲准環境計算，再讓助理摘要。",
        "explanation": "按小時計算失敗次數後，分享獲准的時段和總數就足夠。",
        "options": [
          "上傳完整原始檔",
          "刪除時間欄並保留帳戶資料",
          "按小時彙總，只分享時段和失敗次數"
        ]
      },
      "zh-Hans": {
        "title": "整理交给助手的数据",
        "scenario": "报告只需要每小时的登录失败总数。哪种输入最符合需要？",
        "hint": "先在获准环境计算，再让助手总结。",
        "explanation": "按小时计算失败次数后，共享获准的时段和总数就足够。",
        "options": [
          "上传完整原始文件",
          "删除时间字段并保留账户数据",
          "按小时汇总，只共享时段和失败次数"
        ]
      },
      "en": {
        "title": "Prepare data for an assistant",
        "scenario": "The report only needs total failed sign-ins per hour. Which input fits the task?",
        "hint": "Aggregate in an approved environment before asking for a summary.",
        "explanation": "Count failures by hour. Sharing the approved hour buckets and totals provides enough information.",
        "options": [
          "Upload the full raw file",
          "Remove timestamps and keep account data",
          "Aggregate and share only each hour and its failure count"
        ]
      },
      "ja": {
        "title": "アシスタントに渡すデータを整える",
        "scenario": "必要なのは１時間ごとのログイン失敗数です。どの入力が適切ですか？",
        "hint": "承認された環境で集計してから要約を頼みます。",
        "explanation": "１時間ごとに集計し、共有が承認された時間帯と件数だけを渡せば十分です。",
        "options": [
          "元ファイル全体を渡す",
          "時刻を削除してアカウント情報を残す",
          "集計し、時間帯と失敗数だけを渡す"
        ]
      },
      "es": {
        "title": "Preparar datos para un asistente",
        "scenario": "El informe solo necesita el total de accesos fallidos por hora. ¿Qué entrada encaja?",
        "hint": "Agrega los datos en un entorno aprobado antes de pedir un resumen.",
        "explanation": "Cuenta los fallos por hora. Basta con compartir los intervalos y totales aprobados.",
        "options": [
          "Subir el archivo original completo",
          "Quitar las horas y conservar datos de las cuentas",
          "Agregar y compartir solo cada hora y su número de fallos"
        ]
      }
    }
  }
);
