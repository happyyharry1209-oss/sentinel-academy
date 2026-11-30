// Independently authored workshop datasets, policies, and verification specifications.
const WORKSHOP_CATALOG = [
  {
    "id": "workfiles",
    "title": {"zh-Hant":"檔案與資料基礎","zh-Hans":"文件与数据基础","en":"File and data essentials","ja":"ファイルとデータの基礎","es":"Fundamentos de archivos y datos"},
    "intro": {"zh-Hant":"從位元組、文字編碼及欄位整理學起，逐步建立可重複的資料處理流程。","zh-Hans":"从字节、文本编码和字段整理学起，逐步建立可重复的数据处理流程。","en":"Start with bytes, encoding, and columns, then build a repeatable workflow for examining records.","ja":"バイト、文字コード、列の基礎から、再現可能なデータ処理へ進みます。","es":"Empieza con bytes, codificación y columnas, y construye un flujo de análisis reproducible。"},
    "courses": [
      {
        "id": "utf8-byte-length",
        "title": {"zh-Hant":"計算 UTF-8 檔案長度","zh-Hans":"计算 UTF-8 文件长度","en":"Measure UTF-8 file size","ja":"UTF-8 ファイルの長さを測る","es":"Medir un archivo UTF-8"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          "學習·A\n",
          "資料·B\n"
        ],
        "target": "length"
      },
      {
        "id": "inspect-bom",
        "title": {"zh-Hant":"找出 UTF-8 BOM","zh-Hans":"找出 UTF-8 BOM","en":"Inspect a UTF-8 BOM","ja":"UTF-8 BOM を調べる","es":"Inspeccionar una marca BOM"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          [239,187,191,105,100,10],
          [239,187,191,97,44,98,10]
        ],
        "target": "slice 0 3\nhex"
      },
      {
        "id": "base64-to-text",
        "title": {"zh-Hant":"將 Base64 轉回文字","zh-Hans":"将 Base64 转回文本","en":"Decode Base64 into text","ja":"Base64 を文字列に戻す","es":"Decodificar Base64 como texto"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          "c3RhdHVzPW9rCg==",
          "ZmlsZT1zYW1wbGU="
        ],
        "target": "base64\ntext"
      },
      {
        "id": "inspect-separators",
        "title": {"zh-Hant":"讀出分隔字元的位元組","zh-Hans":"读取分隔字符的字节","en":"Inspect delimiter bytes","ja":"区切り文字のバイトを調べる","es":"Inspeccionar bytes delimitadores"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "id\tstatus\n",
          "id,status\n"
        ],
        "target": "slice 2 3\nhex"
      },
      {
        "id": "normalize-line-endings",
        "title": {"zh-Hant":"統一換行格式","zh-Hans":"统一换行格式","en":"Normalize line endings","ja":"改行コードを統一する","es":"Normalizar saltos de línea"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "host,status\r\nedge,ok\r\n",
          "host,status\rcore,down\r"
        ],
        "target": "lf\ntext"
      },
      {
        "id": "export-approved-fields",
        "title": {"zh-Hant":"只匯出核准欄位","zh-Hans":"只导出核准字段","en":"Export approved columns","ja":"承認された列だけを書き出す","es":"Exportar solo columnas aprobadas"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["id","team","address","status"],
        "samples": [
          [["r1","ops","ana@example.test","ok"],["r2","finance","lee@example.test","hold"],["r3","ops","mei@example.test","ok"]],
          [["r4","audit","kai@example.test","hold"],["r5","ops","chi@example.test","ok"]]
        ],
        "target": "keep id status"
      },
      {
        "id": "filter-queued-records",
        "title": {"zh-Hant":"萃取待處理紀錄","zh-Hans":"筛选待处理记录","en":"Extract queued records","ja":"処理待ちのレコードを抽出する","es":"Extraer registros en cola"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["ticket","state","owner"],
        "samples": [
          [["T22","queued","ops"],["T30","done","qa"],["T02","queued","dev"],["T11","open","ops"]],
          [["T70","done","dev"],["T08","queued","qa"],["T09","queued","ops"],["T31","open","qa"]]
        ],
        "target": "where state = queued\nsort ticket\nkeep ticket owner"
      },
      {
        "id": "sort-numeric-durations",
        "title": {"zh-Hant":"按數值排序處理時間","zh-Hans":"按数值排序处理时间","en":"Rank response durations numerically","ja":"処理時間を数値順に並べる","es":"Ordenar duraciones numéricamente"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["job","seconds","status"],
        "samples": [
          [["J9",120,"done"],["J1",8,"done"],["J3",25,"done"],["J6",4,"running"]],
          [["J4",105,"done"],["J2",9,"done"],["J0",2,"running"],["J8",13,"done"]]
        ],
        "target": "where status = done\nsort seconds desc\nkeep job seconds"
      },
      {
        "id": "deduplicate-by-event",
        "title": {"zh-Hant":"按事件與來源去除重複","zh-Hans":"按事件和来源去除重复","en":"Deduplicate by event and source","ja":"イベントと発生元で重複を除く","es":"Eliminar duplicados por evento y origen"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["event","source","status"],
        "samples": [
          [["E1","a","new"],["E2","a","ok"],["E1","b","new"],["E1","a","new"],["E2","a","ok"]],
          [["E3","c","ok"],["E3","d","ok"],["E3","c","ok"],["E4","c","new"]]
        ],
        "target": "unique event source\nkeep event source"
      },
      {
        "id": "summarize-file-traffic",
        "title": {"zh-Hant":"彙總每個來源的資料量","zh-Hans":"汇总每个来源的数据量","en":"Total bytes by data source","ja":"発生元ごとのバイト数を集計する","es":"Sumar bytes por origen"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["source","bytes","direction"],
        "samples": [
          [["a",10,"in"],["b",90,"in"],["a",14,"in"],["a",30,"out"],["b",7,"in"]],
          [["a",32,"in"],["c",2,"out"],["c",11,"in"],["a",3,"in"],["c",14,"in"]]
        ],
        "target": "where direction = in\nsum bytes source\nsort sum desc"
      }
    ]
  },
  {
    "id": "netops",
    "title": {"zh-Hant":"網絡與 DNS 防護","zh-Hans":"网络与 DNS 防护","en":"Networking and DNS defense","ja":"ネットワークと DNS 防御","es":"Defensa de redes y DNS"},
    "intro": {"zh-Hant":"用 DNS、HTTPS 及連線紀錄排查服務，再用模擬規則限制資料流向。","zh-Hans":"使用 DNS、HTTPS 和连接日志排查服务，再用模拟规则限制数据流向。","en":"Diagnose services from DNS, HTTPS, and connection evidence, then restrict traffic in a policy simulator.","ja":"DNS、HTTPS、接続の記録から障害を切り分け、シミュレーターで通信を制限します。","es":"Diagnostica servicios con evidencia de DNS, HTTPS y conectividad, y restringe tráfico en un simulador."},
    "courses": [
      {
        "id": "dns-ipv6-inventory",
        "title": {"zh-Hant":"核對 IPv6 紀錄清單","zh-Hans":"核对 IPv6 记录清单","en":"Inventory IPv6 records","ja":"IPv6 レコードを棚卸しする","es":"Inventariar registros IPv6"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["host","type","address"],
        "samples": [
          [["files","AAAA","2001:db8::8"],["api","A","192.0.2.9"],["app","AAAA","2001:db8::9"],["www","CNAME","app"]],
          [["api","A","192.0.2.7"],["edge","AAAA","2001:db8::c"],["admin","AAAA","2001:db8::d"],["files","CNAME","edge"]]
        ],
        "target": "where type = AAAA\nsort host\nkeep host address"
      },
      {
        "id": "dns-ttl-migration",
        "title": {"zh-Hant":"找出超出遷移 TTL 的紀錄","zh-Hans":"找出超出迁移 TTL 的记录","en":"Find records exceeding the migration TTL","ja":"移行 TTL を超えるレコードを探す","es":"Detectar registros que superan el TTL de migración"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["host","stage","ttl"],
        "samples": [
          [["web","migrate",900],["docs","migrate",60],["edge","stable",3600],["api","migrate",120]],
          [["cdn","migrate",180],["mx","stable",600],["files","migrate",30],["core","migrate",300]]
        ],
        "target": "where stage = migrate\nwhere ttl > 60\nsort ttl desc\nkeep host ttl"
      },
      {
        "id": "dns-servfail-count",
        "title": {"zh-Hant":"按解析器統計 SERVFAIL","zh-Hans":"按解析器统计 SERVFAIL","en":"Count SERVFAIL by resolver","ja":"リゾルバー別に SERVFAIL を数える","es":"Contar SERVFAIL por resolvedor"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["resolver","reply","segment"],
        "samples": [
          [["r2","SERVFAIL","staff"],["r1","NOERROR","guest"],["r1","SERVFAIL","staff"],["r2","SERVFAIL","guest"],["r2","NXDOMAIN","staff"]],
          [["r3","NXDOMAIN","guest"],["r3","SERVFAIL","staff"],["r2","SERVFAIL","staff"],["r3","SERVFAIL","guest"],["r2","NOERROR","guest"]]
        ],
        "target": "where reply = SERVFAIL\ncount resolver\nsort count desc"
      },
      {
        "id": "tls-expiry-calendar",
        "title": {"zh-Hant":"建立憑證到期清單","zh-Hans":"建立证书到期清单","en":"Build a certificate renewal queue","ja":"証明書の更新待ち一覧を作る","es":"Crear una cola de renovaciones TLS"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["service","days","status"],
        "samples": [
          [["app",14,"active"],["old",1,"retired"],["files",7,"active"],["edge",60,"active"],["api",30,"active"]],
          [["vault",2,"active"],["mail",0,"retired"],["web",45,"active"],["vpn",22,"active"]]
        ],
        "target": "where status = active\nwhere days <= 30\nsort days\nkeep service days"
      },
      {
        "id": "network-high-latency",
        "title": {"zh-Hant":"找出高延遲的成功探測","zh-Hans":"找出高延迟的成功探测","en":"Find high-latency successful probes","ja":"成功した高遅延プローブを探す","es":"Detectar sondas exitosas de alta latencia"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["host","result","latency_ms"],
        "samples": [
          [["api","ok",240],["db","timeout",500],["web","ok",15],["mail","ok",160]],
          [["api","timeout",900],["edge","ok",390],["files","ok",125],["vpn","ok",190]]
        ],
        "target": "where result = ok\nwhere latency_ms >= 150\nsort latency_ms desc\nkeep host latency_ms"
      },
      {
        "id": "tls-hostname-audit",
        "title": {"zh-Hant":"找出名稱驗證失敗的服務","zh-Hans":"找出名称验证失败的服务","en":"Audit TLS hostname failures","ja":"TLS のホスト名検証失敗を調べる","es":"Auditar fallos de nombre de host TLS"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["service","verify","san","chain"],
        "samples": [
          [["vpn","name-mismatch","backup.example","ok"],["demo","expired","demo.example","ok"],["portal","ok","portal.example","ok"],["reports","name-mismatch","files.example","ok"]],
          [["admin","ok","admin.example","ok"],["auth","name-mismatch","app.example","ok"],["files","expired","files.example","ok"],["blog","name-mismatch","docs.example","ok"]]
        ],
        "target": "where verify = name-mismatch\nsort service\nkeep service san"
      },
      {
        "id": "dns-resolver-egress",
        "title": {"zh-Hant":"限制 DNS 解析流向","zh-Hans":"限制 DNS 解析流向","en":"Restrict DNS resolver traffic","ja":"DNS リゾルバー通信を制限する","es":"Restringir tráfico del resolvedor DNS"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","zone","protocol"],
        "target": "allow role=resolver action=query zone=upstream protocol=dns"
      },
      {
        "id": "vpn-managed-entry",
        "title": {"zh-Hant":"只准受管裝置建立 VPN","zh-Hans":"只允许受管设备建立 VPN","en":"Require managed devices for VPN","ja":"VPN に管理対象端末を必須にする","es":"Exigir dispositivos gestionados para VPN"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","device","mfa"],
        "target": "allow role=staff action=connect device=managed mfa=yes"
      },
      {
        "id": "backup-net-segmentation",
        "title": {"zh-Hant":"隔離備份網段的讀寫","zh-Hans":"隔离备份网段的读写","en":"Segment network access to backups","ja":"バックアップ網のアクセスを分離する","es":"Segmentar el acceso de red a copias"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","zone","approved"],
        "target": "allow role=backup-agent action=write zone=vault\nallow role=recovery action=read zone=vault approved=yes"
      },
      {
        "id": "network-incident-drill",
        "title": {"zh-Hant":"整合出口流量事件","zh-Hans":"整合出口流量事件","en":"Build an egress incident report","ja":"外向き通信のインシデント報告を作る","es":"Crear un informe de tráfico saliente"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["host","direction","outcome","bytes"],
        "samples": [
          [["api","out","denied",60],["web","out","denied",300],["api","out","denied",90],["web","out","allowed",1000],["db","in","denied",600],["api","out","denied",200]],
          [["cache","out","denied",25],["auth","out","denied",260],["cache","out","denied",25],["auth","in","denied",900],["auth","out","allowed",1800]]
        ],
        "target": "where direction = out\nwhere outcome = denied\nsum bytes host\nsort sum desc\nlimit 2"
      }
    ]
  },
  {
    "id": "web-defense",
    "title": {"zh-Hant":"網站與 API 防護","zh-Hans":"网站与 API 防护","en":"Web and API defense","ja":"ウェブと API の防御","es":"Defensa web y de API"},
    "intro": {"zh-Hant":"從 HTTP 觀察找出需要修正的行為，然後用請求矩陣驗證授權邊界。","zh-Hans":"从 HTTP 观察找出需要修复的行为，然后用请求矩阵验证授权边界。","en":"Use HTTP evidence to find misconfigurations, then verify authorization boundaries against a matrix of requests.","ja":"HTTP の観測から設定不備を探し、リクエストの表で認可境界を確かめます。","es":"Detecta fallos de configuración con datos HTTP y verifica las reglas de acceso con una matriz de solicitudes."},
    "courses": [
      {
        "id": "api-errors-by-service",
        "title": {"zh-Hant":"找出各服務的伺服器錯誤","zh-Hans":"找出各服务的服务器错误","en":"Count server errors by service","ja":"サービス別にサーバーエラーを数える","es":"Contar errores de servidor por servicio"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["service","status","route"],
        "samples": [
          [["docs",503,"read"],["api",200,"read"],["api",500,"write"],["api",502,"read"],["docs",404,"read"]],
          [["sync",504,"write"],["web",200,"read"],["sync",500,"read"],["web",429,"write"],["files",503,"read"]]
        ],
        "target": "where status >= 500\ncount service\nsort count desc"
      },
      {
        "id": "cookie-security-audit",
        "title": {"zh-Hant":"找出缺少 HttpOnly 的登入 Cookie","zh-Hans":"找出缺少 HttpOnly 的登录 Cookie","en":"Audit HttpOnly on session cookies","ja":"セッション Cookie の HttpOnly を監査する","es":"Auditar HttpOnly en cookies de sesión"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["site","purpose","httponly","secure"],
        "samples": [
          [["docs","session","no","yes"],["media","preferences","no","yes"],["api","session","yes","yes"],["admin","session","no","no"]],
          [["mail","session","no","yes"],["help","preferences","no","no"],["files","session","yes","no"],["portal","session","no","yes"]]
        ],
        "target": "where purpose = session\nwhere httponly = no\nsort site\nkeep site secure"
      },
      {
        "id": "https-mixed-content",
        "title": {"zh-Hant":"整理混合內容修復清單","zh-Hans":"整理混合内容修复清单","en":"Triage mixed-content fixes","ja":"混在コンテンツの修正一覧を作る","es":"Priorizar arreglos de contenido mixto"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["page","scheme","asset","kind"],
        "samples": [
          [["help","https","cdn-old","http"],["home","https","cdn","https"],["dev","http","mock","http"],["admin","https","charts","http"]],
          [["dashboard","https","charts","http"],["help","https","cdn","https"],["local","http","demo","http"],["account","https","img-old","http"]]
        ],
        "target": "where scheme = https\nwhere kind = http\nsort page\nkeep page asset"
      },
      {
        "id": "api-rate-limit-pressure",
        "title": {"zh-Hant":"衡量限流對各用戶端的影響","zh-Hans":"衡量限流对各客户端的影响","en":"Measure rate-limit pressure","ja":"クライアント別にレート制限の影響を測る","es":"Medir la presión de los límites de uso"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["client","status","weight"],
        "samples": [
          [["app",429,1],["ops",200,1],["sdk",429,4],["app",429,2],["sdk",503,7]],
          [["sync",429,5],["ops",429,3],["app",200,1],["sync",429,2],["ops",401,6]]
        ],
        "target": "where status = 429\nsum weight client\nsort sum desc"
      },
      {
        "id": "http-cache-sensitive",
        "title": {"zh-Hant":"揪出被公開快取的敏感回應","zh-Hans":"找出被公开缓存的敏感响应","en":"Find sensitive responses eligible for public caching","ja":"公開キャッシュ対象の機密応答を探す","es":"Detectar respuestas sensibles en caché pública"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["route","data","cache","status"],
        "samples": [
          [["profile","private","public",200],["docs","public","public",200],["billing","private","private",200],["tokens","private","public",403]],
          [["download","private","public",200],["logo","public","public",200],["admin","private","private",200],["invoices","private","public",200]]
        ],
        "target": "where data = private\nwhere cache = public\nwhere status = 200\nsort route\nkeep route"
      },
      {
        "id": "api-page-readonly",
        "title": {"zh-Hant":"設定 API 唯讀授權","zh-Hans":"设置 API 只读授权","en":"Enforce read-only API access","ja":"API を読み取り専用にする","es":"Aplicar acceso de solo lectura a una API"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource"],
        "target": "allow role=viewer action=read resource=articles"
      },
      {
        "id": "api-resource-boundary",
        "title": {"zh-Hant":"限制同租戶文件存取","zh-Hans":"限制同租户文档访问","en":"Restrict document access to the same tenant","ja":"文書アクセスを同一テナントに限定する","es":"Restringir el acceso al mismo inquilino"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","tenant"],
        "target": "allow role=member action=read resource=document tenant=same"
      },
      {
        "id": "web-uploads-quarantine",
        "title": {"zh-Hant":"將新附件限制在隔離區","zh-Hans":"将新附件限制在隔离区","en":"Restrict new files to quarantine","ja":"新規添付を隔離領域に限定する","es":"Limitar adjuntos nuevos a cuarentena"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","zone","state"],
        "target": "allow role=upload-service action=write zone=quarantine state=new\nallow role=scanner action=read zone=quarantine"
      },
      {
        "id": "web-publish-review",
        "title": {"zh-Hant":"分開預覽與正式發佈","zh-Hans":"分开预览与正式发布","en":"Separate preview from production publishing","ja":"プレビューと本番公開を分離する","es":"Separar la vista previa de la publicación"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","mode","approved"],
        "target": "allow role=editor action=publish mode=preview\nallow role=release action=publish mode=production approved=yes"
      },
      {
        "id": "web-acl-capstone",
        "title": {"zh-Hant":"驗證發佈流程的職責分離","zh-Hans":"验证发布流程的职责分离","en":"Validate separation of publishing duties","ja":"公開フローの職務分離を検証する","es":"Validar la separación de funciones de publicación"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","resource","approved","status"],
        "target": "allow role=editor action=write resource=draft\nallow role=reviewer action=approve resource=draft\nallow role=release action=publish resource=article approved=yes\ndeny status=suspended"
      }
    ]
  },
  {
    "id": "iam",
    "title": {"zh-Hant":"身分與權限工程","zh-Hans":"身份与权限工程","en":"Identity and access engineering","ja":"ID とアクセス権限設計","es":"Ingeniería de identidad y acceso"},
    "intro": {"zh-Hant":"把最小權限寫成可測試的規則，並驗證過期、停權或範圍不符的請求。","zh-Hans":"把最小权限写成可测试的规则，并验证过期、停权或范围不符的请求。","en":"Write testable least-privilege rules and exercise expiry, suspension, and scope boundaries.","ja":"最小権限をテスト可能なルールにし、期限、停止、範囲の境界を確認します。","es":"Redacta reglas verificables de mínimo privilegio y comprueba caducidad, suspensión y alcance."},
    "courses": [
      {
        "id": "stale-admin-accounts",
        "title": {"zh-Hant":"盤點長期未用的管理帳戶","zh-Hans":"盘点长期未用的管理员账户","en":"Review dormant administrator accounts","ja":"休眠管理者アカウントを見直す","es":"Revisar cuentas administrativas inactivas"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["account","role","idle_days","state"],
        "samples": [
          [["kian","admin",93,"active"],["ana","member",120,"active"],["old","admin",300,"disabled"],["mei","admin",45,"active"]],
          [["lee","admin",91,"active"],["qa","admin",90,"active"],["ops","admin",30,"active"],["svc","member",270,"active"]]
        ],
        "target": "where role = admin\nwhere state = active\nwhere idle_days >= 90\nsort idle_days desc\nkeep account idle_days"
      },
      {
        "id": "service-account-expiry",
        "title": {"zh-Hant":"找出即將過期的服務憑據","zh-Hans":"找出即将过期的服务凭据","en":"Inventory expiring service credentials","ja":"期限が近いサービス認証情報を調べる","es":"Inventariar credenciales de servicio próximas a caducar"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["name","type","days","owner"],
        "samples": [
          [["deploy","service",4,"ops"],["lee","human",1,"staff"],["report","service",8,"finance"],["scan","service",30,"sec"]],
          [["api","service",1,"platform"],["kim","human",0,"staff"],["dns","service",7,"net"],["store","service",9,"ops"]]
        ],
        "target": "where type = service\nwhere days <= 7\nsort days\nkeep name owner days"
      },
      {
        "id": "guest-time-limited",
        "title": {"zh-Hant":"給訪客限時閱覽權","zh-Hans":"给访客限时阅读权限","en":"Grant time-limited guest reading","ja":"ゲストの閲覧を期限付きで許可する","es":"Conceder lectura temporal a invitados"},
        "mode": "policy",
        "level": "beginner",
        "minutes": 8,
        "fields": ["role","action","resource","token"],
        "target": "allow role=guest action=read resource=meeting-notes token=valid"
      },
      {
        "id": "admin-stepup-mfa",
        "title": {"zh-Hant":"為管理操作強制多重要素驗證","zh-Hans":"为管理操作强制多因素认证","en":"Require step-up MFA for administration","ja":"管理操作に追加の MFA を要求する","es":"Exigir MFA adicional para administración"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","mfa","device"],
        "target": "allow role=admin action=rotate mfa=yes device=managed"
      },
      {
        "id": "workload-principal-scope",
        "title": {"zh-Hant":"限制部署服務身分的用途","zh-Hans":"限制部署服务身份的用途","en":"Scope a deployment identity","ja":"デプロイ用 ID の用途を絞る","es":"Limitar el alcance de una identidad de despliegue"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","token"],
        "target": "allow role=release-bot action=write resource=artifacts token=valid"
      },
      {
        "id": "temp-audit-expiry",
        "title": {"zh-Hant":"只准審計員讀取批准資料","zh-Hans":"只允许审计员读取批准资料","en":"Limit audit access to approved records","ja":"監査アクセスを承認済み資料に限定する","es":"Limitar la auditoría a registros aprobados"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","token"],
        "target": "allow role=auditor action=read resource=quarterly-audit token=valid"
      },
      {
        "id": "helpdesk-owner-verify",
        "title": {"zh-Hant":"區分客服與帳戶擁有者","zh-Hans":"区分客服与账户所有者","en":"Separate helpdesk access from account ownership","ja":"サポートとアカウント所有者を区別する","es":"Separar asistencia y titularidad de cuentas"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","owner","approved"],
        "target": "allow role=member action=read resource=account owner=self\nallow role=helpdesk action=read resource=account approved=yes"
      },
      {
        "id": "iam-deny-suspended",
        "title": {"zh-Hant":"測試停權覆寫規則","zh-Hans":"测试停权覆盖规则","en":"Test suspension as a deny override","ja":"停止状態の拒否優先をテストする","es":"Probar la suspensión como veto prioritario"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","status"],
        "target": "allow role=member action=read resource=wiki\ndeny status=suspended"
      },
      {
        "id": "critical-break-glass",
        "title": {"zh-Hant":"驗證緊急權限受控範圍","zh-Hans":"验证紧急权限的受控范围","en":"Verify emergency-access constraints","ja":"緊急アクセスの制約を検証する","es":"Verificar restricciones de acceso de emergencia"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","resource","token","approved"],
        "target": "allow role=oncall action=restore resource=critical token=valid approved=yes"
      },
      {
        "id": "iam-role-matrix-capstone",
        "title": {"zh-Hant":"驗證角色、裝置與停權的組合","zh-Hans":"验证角色、设备与停权的组合","en":"Test role, device, and suspension combinations","ja":"ロール、端末、停止状態の組み合わせを検証する","es":"Probar combinaciones de rol, dispositivo y suspensión"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","device","mfa","status"],
        "target": "allow role=operator action=read device=managed\nallow role=supervisor action=approve device=managed mfa=yes\ndeny status=suspended"
      }
    ]
  },
  {
    "id": "forensics",
    "title": {"zh-Hant":"數碼鑑證與證據","zh-Hans":"数字取证与证据","en":"Digital forensics and evidence","ja":"デジタルフォレンジックと証拠","es":"Análisis forense y evidencias"},
    "intro": {"zh-Hant":"從檔案標記和位元組範圍開始，再整理時間線、工作階段及證據交接清單。","zh-Hans":"从文件标记和字节范围开始，再整理时间线、会话和证据交接清单。","en":"Start with file markers and byte ranges, then correlate events and prepare an evidence hand-off.","ja":"ファイルの識別子やバイト範囲から学び、時系列、セッション、証拠の引き継ぎに進みます。","es":"Empieza por marcas de archivos y rangos de bytes, y después correlaciona eventos y prepara la entrega de evidencias."},
    "courses": [
      {
        "id": "find-png-file-magic",
        "title": {"zh-Hant":"擷取 PNG 檔案標記","zh-Hans":"提取 PNG 文件标记","en":"Extract a PNG file signature","ja":"PNG のマジックバイトを取り出す","es":"Extraer la firma de un archivo PNG"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          [137,80,78,71,13,10,26,10,0,0,0,13],
          [137,80,78,71,13,10,26,10,0,0,1,33]
        ],
        "target": "slice 0 8\nhex"
      },
      {
        "id": "compare-archive-header",
        "title": {"zh-Hant":"辨認封存檔的前置標記","zh-Hans":"辨认归档文件的起始标记","en":"Inspect an archive header","ja":"アーカイブのヘッダーを調べる","es":"Inspeccionar la cabecera de un archivo"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          [80,75,3,4,20,0,1,0],
          [80,75,5,6,0,0,0,0]
        ],
        "target": "slice 0 4\nhex"
      },
      {
        "id": "recover-embedded-note",
        "title": {"zh-Hant":"擷取容器中的文字片段","zh-Hans":"提取容器中的文本片段","en":"Recover text from a file container","ja":"コンテナーからテキストを復元する","es":"Recuperar texto de un contenedor"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          "HDR1case-042\nEND",
          "HDR2case-091\nEND"
        ],
        "target": "slice 4 12\ntext"
      },
      {
        "id": "hex-evidence-note",
        "title": {"zh-Hant":"解碼十六進位證據片段","zh-Hans":"解码十六进制证据片段","en":"Decode an evidence hex excerpt","ja":"16 進数の証拠抜粋を復号する","es":"Decodificar un fragmento hexadecimal"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "61 75 64 69 74 0a",
          "72 65 76 69 65 77 0a"
        ],
        "target": "unhex\ntext"
      },
      {
        "id": "fingerprint-evidence-section",
        "title": {"zh-Hant":"對證據的有效資料段計算指紋","zh-Hans":"对证据的有效数据段计算指纹","en":"Fingerprint an evidence payload","ja":"証拠のデータ部の指紋を計算する","es":"Calcular la huella de los datos de evidencia"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "HEADlog-001\nTAIL",
          "HEADlog-227\nTAIL"
        ],
        "target": "slice 4 12\nsha256"
      },
      {
        "id": "forensic-session-scope",
        "title": {"zh-Hant":"用雙欄位關聯下載活動","zh-Hans":"用双字段关联下载活动","en":"Correlate downloads using two fields","ja":"二つの項目でダウンロードを照合する","es":"Correlacionar descargas con dos campos"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["event","user","session","action"],
        "samples": [
          [["E11","ana","S17","login"],["E14","ana","S17","download"],["E12","ana","S99","download"],["E13","lee","S17","download"],["E15","ana","S17","download"]],
          [["Q88","ana","S17","download"],["Q07","ana","S17","edit"],["Q19","kim","S17","download"],["Q22","ana","S17","download"],["Q33","ana","S88","download"]]
        ],
        "target": "where user = ana\nwhere session = S17\nwhere action = download\nsort event\nkeep event session"
      },
      {
        "id": "forensic-source-digests",
        "title": {"zh-Hant":"找出原始證據的完整性異常","zh-Hans":"找出原始证据的完整性异常","en":"Find integrity failures in original evidence","ja":"原本証拠の完全性異常を探す","es":"Encontrar fallos de integridad en originales"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["item","kind","digest","custodian"],
        "samples": [
          [["ev1","original","mismatch","mei"],["ev4","copy","mismatch","lee"],["ev2","original","match","kai"],["ev3","original","mismatch","ana"]],
          [["K1","original","match","mei"],["K3","original","mismatch","ana"],["K2","copy","mismatch","kai"],["K5","original","mismatch","lee"]]
        ],
        "target": "where kind = original\nwhere digest = mismatch\nsort item\nkeep item custodian"
      },
      {
        "id": "file-extension-mismatch",
        "title": {"zh-Hant":"盤點副檔名與檔案格式不一致","zh-Hans":"盘点扩展名与文件格式不一致","en":"Inspect reviewed file-format mismatches","ja":"拡張子と形式の不一致を調べる","es":"Revisar discrepancias entre extensión y formato"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["file","match","inspected","type"],
        "samples": [
          [["f09","yes","yes","png"],["f01","no","yes","zip"],["f04","no","no","unknown"],["f03","no","yes","pdf"]],
          [["re2","no","yes","png"],["re1","yes","yes","pdf"],["re3","no","no","unknown"],["re5","no","yes","zip"]]
        ],
        "target": "where match = no\nwhere inspected = yes\nsort file\nkeep file type"
      },
      {
        "id": "forensic-normalize-timeline",
        "title": {"zh-Hant":"統一跨時區證據的時間線","zh-Hans":"统一跨时区证据时间线","en":"Normalize a cross-time-zone timeline","ja":"タイムゾーンをまたぐ時系列を正規化する","es":"Normalizar una cronología multizona"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["event","time","source"],
        "samples": [
          [["H1","2026-10-12T16:02:00+08:00","hk"],["J1","2026-10-12T17:00:00+09:00","jp"],["G1","2026-10-12T07:59:30Z","utc"]],
          [["J2","2026-10-14T17:03:00+09:00","jp"],["H2","2026-10-14T16:02:00+08:00","hk"],["G2","2026-10-14T08:01:00Z","utc"]]
        ],
        "target": "utc time normalized\nsort normalized\nkeep event normalized source"
      },
      {
        "id": "evidence-handoff-capstone",
        "title": {"zh-Hant":"建立證據交接清單","zh-Hans":"建立证据交接清单","en":"Build the evidence transfer manifest","ja":"証拠の引き継ぎ一覧を作る","es":"Construir el manifiesto de custodia"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["item","role","sealed","digest","handler"],
        "samples": [
          [["D2","original","yes","match","ana"],["D1","original","no","match","kai"],["D3","copy","yes","match","kai"],["D4","original","yes","mismatch","lee"],["D5","original","yes","match","mei"]],
          [["E4","original","yes","match","lee"],["E5","copy","yes","match","ana"],["E1","original","yes","match","mei"],["E2","original","no","mismatch","kai"]]
        ],
        "target": "where role = original\nwhere sealed = yes\nwhere digest = match\nsort item\nkeep item handler"
      }
    ]
  },
  {
    "id": "incident",
    "title": {"zh-Hant":"監察與事件應變","zh-Hans":"监控与事件响应","en":"Monitoring and incident response","ja":"監視とインシデント対応","es":"Monitorización y respuesta a incidentes"},
    "intro": {"zh-Hant":"從告警和稽核紀錄抽取證據，先做小範圍調查，再建立可交接的應變摘要。","zh-Hans":"从告警和审计日志提取证据，先做小范围调查，再建立可交接的响应摘要。","en":"Extract evidence from alerts and audit logs, then produce reports that an incident team can act on.","ja":"アラートと監査ログから証拠を抽出し、対応チームに渡せる報告を作ります。","es":"Extrae evidencia de alertas y auditorías y prepara informes para el equipo de respuesta."},
    "courses": [
      {
        "id": "queue-critical-open",
        "title": {"zh-Hant":"篩出仍待處理的高優先告警","zh-Hans":"筛出仍待处理的高优先告警","en":"Triage open critical alerts","ja":"未対応の重大アラートを選別する","es":"Clasificar alertas críticas pendientes"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["id","severity","state","minutes"],
        "samples": [
          [["A4",5,"new",14],["A2",2,"new",20],["A3",5,"closed",90],["A1",5,"new",25]],
          [["B2",5,"new",6],["B1",4,"new",8],["B3",5,"closed",5],["B4",5,"new",13]]
        ],
        "target": "where severity = 5\nwhere state = new\nsort minutes desc\nkeep id minutes"
      },
      {
        "id": "repeating-mfa-events",
        "title": {"zh-Hant":"按帳戶計算重複驗證回報","zh-Hans":"按账户计算重复验证报告","en":"Count repeated MFA reports by account","ja":"アカウント別に MFA 通報を数える","es":"Contar informes MFA repetidos por cuenta"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["user","event","channel"],
        "samples": [
          [["mei","mfa-denied","app"],["lee","mfa-success","app"],["mei","mfa-denied","app"],["ana","mfa-denied","helpdesk"],["ana","logoff","app"]],
          [["ana","mfa-denied","app"],["joe","mfa-denied","helpdesk"],["ana","mfa-denied","helpdesk"],["joe","mfa-success","app"],["kim","mfa-denied","app"]]
        ],
        "target": "where event = mfa-denied\ncount user\nsort count desc"
      },
      {
        "id": "monitoring-false-positive",
        "title": {"zh-Hant":"排除已核准的維護告警","zh-Hans":"排除已获批的维护告警","en":"Exclude approved maintenance alerts","ja":"承認済み保守のアラートを除く","es":"Excluir alertas de mantenimiento aprobado"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["id","reason","approved","priority"],
        "samples": [
          [["e3","maintenance","yes",5],["e2","service","no",4],["e1","maintenance","no",5],["e4","service","no",2]],
          [["r4","maintenance","yes",5],["r3","service","no",5],["r2","maintenance","no",1],["r1","service","no",4]]
        ],
        "target": "where approved = no\nwhere priority >= 4\nsort priority desc\nkeep id reason priority"
      },
      {
        "id": "service-impact-ranking",
        "title": {"zh-Hant":"按受影響使用者估算影響","zh-Hans":"按受影响用户估算影响","en":"Rank service impact by affected users","ja":"影響を受けた利用者数で順位を付ける","es":"Clasificar impacto por personas afectadas"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["event","service","users","state"],
        "samples": [
          [["X1","portal",40,"confirmed"],["X2","api",16,"confirmed"],["X3","portal",62,"confirmed"],["X4","api",900,"unverified"]],
          [["Y1","mail",75,"unverified"],["Y2","portal",35,"confirmed"],["Y3","mail",48,"confirmed"],["Y4","portal",8,"confirmed"]]
        ],
        "target": "where state = confirmed\nsum users service\nsort sum desc"
      },
      {
        "id": "incident-open-duration",
        "title": {"zh-Hant":"整理未控制事件的處理時間","zh-Hans":"整理未控制事件的处理时长","en":"Rank time spent on uncontained cases","ja":"未封じ込め事案の経過時間を調べる","es":"Ordenar casos aún sin contención por duración"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["case","branch","contained","age_hours"],
        "samples": [
          [["C7","hr","no",12],["C1","finance","yes",60],["C3","ops","no",48],["C4","sales","no",2]],
          [["R2","it","no",24],["R1","ops","no",1],["R4","sales","yes",100],["R3","hr","no",23]]
        ],
        "target": "where contained = no\nsort age_hours desc\nkeep case branch age_hours"
      },
      {
        "id": "incident-alert-dedupe",
        "title": {"zh-Hant":"合併跨感測器的重複告警","zh-Hans":"合并跨传感器的重复告警","en":"Deduplicate alerts across sensors","ja":"センサー間でアラートを重複排除する","es":"Deduplicar alertas de varios sensores"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["signature","host","sensor","severity"],
        "samples": [
          [["F1","edge","west",4],["F1","edge","east",4],["F1","core","east",4],["F2","core","east",2],["F2","web","west",5]],
          [["G1","vault","r1",5],["G1","vault","r2",5],["G1","admin","r2",5],["G2","admin","r1",2]]
        ],
        "target": "where severity >= 4\nunique signature host\nkeep signature host"
      },
      {
        "id": "incident-hourly-failures",
        "title": {"zh-Hant":"識別登入失敗的高峰時段","zh-Hans":"识别登录失败的高峰时段","en":"Find peaks in failed sign-ins","ja":"ログイン失敗のピークを探す","es":"Buscar picos de accesos fallidos"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["time","outcome","channel"],
        "samples": [
          [["2026-10-12T09:01:00Z","fail","app"],["2026-10-12T09:11:00Z","fail","app"],["2026-10-12T09:44:00Z","ok","admin"],["2026-10-12T10:20:00Z","fail","admin"]],
          [["2026-10-14T11:00:00+01:00","fail","app"],["2026-10-14T11:20:00+01:00","fail","admin"],["2026-10-14T10:40:00Z","ok","admin"],["2026-10-14T11:10:00Z","fail","app"]]
        ],
        "target": "where outcome = fail\nhour time bucket\ncount bucket\nsort count desc"
      },
      {
        "id": "containment-verify-isolation",
        "title": {"zh-Hant":"核對受控裝置的隔離狀態","zh-Hans":"核对受控设备的隔离状态","en":"Verify isolation of contained devices","ja":"封じ込め対象端末の隔離を確認する","es":"Verificar el aislamiento de dispositivos contenidos"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["asset","expected","observed","service"],
        "samples": [
          [["D7","isolate","open","mail"],["D9","isolate","isolate","app"],["D4","open","open","docs"],["D5","isolate","open","admin"]],
          [["N3","open","open","api"],["N2","isolate","open","net"],["N1","isolate","isolate","docs"],["N5","isolate","open","home"]]
        ],
        "target": "where expected = isolate\nwhere observed != isolate\nsort asset\nkeep asset service"
      },
      {
        "id": "root-cause-evidence",
        "title": {"zh-Hant":"只保留有證據支持的根因","zh-Hans":"只保留有证据支持的根因","en":"Separate supported findings from hypotheses","ja":"裏付けのある所見と仮説を分ける","es":"Separar hallazgos respaldados de hipótesis"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["finding","type","independent","status"],
        "samples": [
          [["F4","cause",2,"verified"],["F1","cause",1,"verified"],["F2","symptom",4,"verified"],["F3","cause",3,"pending"],["F5","cause",3,"verified"]],
          [["G7","cause",0,"pending"],["G2","cause",3,"verified"],["G4","symptom",2,"verified"],["G3","cause",2,"verified"]]
        ],
        "target": "where type = cause\nwhere status = verified\nwhere independent >= 2\nsort independent desc\nkeep finding independent"
      },
      {
        "id": "incident-handoff-capstone",
        "title": {"zh-Hant":"製作跨服務應變交接摘要","zh-Hans":"制作跨服务响应交接摘要","en":"Produce a multi-service incident handoff","ja":"複数サービスの対応引き継ぎを作る","es":"Preparar un traspaso de incidentes multiservicio"},
        "mode": "query",
        "level": "advanced",
        "minutes": 18,
        "fields": ["case","service","minutes","priority","verified"],
        "samples": [
          [["I1","app",10,5,"yes"],["I2","db",45,5,"yes"],["I3","app",31,4,"yes"],["I4","web",90,5,"no"],["I5","app",21,5,"yes"],["I6","db",3,2,"yes"]],
          [["M1","portal",11,5,"yes"],["M2","auth",14,4,"yes"],["M3","portal",31,5,"yes"],["M4","vault",180,5,"no"],["M5","auth",9,2,"yes"]]
        ],
        "target": "where verified = yes\nwhere priority >= 4\nsum minutes service\nsort sum desc\nlimit 2"
      }
    ]
  },
  {
    "id": "crypto",
    "title": {"zh-Hant":"密碼與檔案完整性","zh-Hans":"密码与文件完整性","en":"Cryptography and file integrity","ja":"暗号とファイルの完全性","es":"Criptografía e integridad de archivos"},
    "intro": {"zh-Hant":"從實際位元組計算摘要，再處理序列化、訊息驗證和經驗證的解密。","zh-Hans":"从实际字节计算摘要，再处理序列化、消息验证和经过认证的解密。","en":"Compute digests over actual bytes, then work with serialization, message authentication, and authenticated decryption.","ja":"実際のバイトからダイジェストを計算し、直列化、メッセージ認証、認証付き復号を実践します。","es":"Calcula resúmenes sobre bytes reales y practica serialización, autenticación de mensajes y descifrado autenticado."},
    "courses": [
      {
        "id": "sha256-release-manifest",
        "title": {"zh-Hant":"為發佈檔建立 SHA‑256 摘要","zh-Hans":"为发布文件建立 SHA‑256 摘要","en":"Generate a SHA-256 release digest","ja":"リリースの SHA-256 を計算する","es":"Generar un resumen SHA-256 de versión"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          "release=2026.10\nchannel=stable\n",
          "release=2026.11\nchannel=beta\n"
        ],
        "target": "sha256"
      },
      {
        "id": "sha384-binary-manifest",
        "title": {"zh-Hant":"為二進位附件計算 SHA‑384","zh-Hans":"为二进制附件计算 SHA‑384","en":"Digest a binary artifact with SHA-384","ja":"バイナリの SHA-384 を計算する","es":"Calcular SHA-384 de un archivo binario"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          [0,1,2,249,254,10],
          [8,1,4,248,253,9]
        ],
        "target": "sha384"
      },
      {
        "id": "hash-unwrapped-base64",
        "title": {"zh-Hant":"先解碼再計算 SHA‑512","zh-Hans":"先解码再计算 SHA‑512","en":"Hash decoded bytes with SHA-512","ja":"Base64 を展開して SHA-512 を計算する","es":"Calcular SHA-512 de bytes decodificados"},
        "mode": "bytes",
        "level": "beginner",
        "minutes": 8,
        "samples": [
          "bWFuaWZlc3Q9dmVyaWZpZWQK",
          "cHVibGlzaGVkPXRydWUK"
        ],
        "target": "base64\nsha512"
      },
      {
        "id": "hash-deterministic-newlines",
        "title": {"zh-Hant":"標準化換行後產生摘要","zh-Hans":"标准化换行后生成摘要","en":"Digest a normalized text artifact","ja":"改行を正規化してからダイジェストを求める","es":"Resumir un archivo con saltos normalizados"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "app=web\r\nbuild=42\r\n",
          "app=ops\rbuild=57\r"
        ],
        "target": "lf\nsha256"
      },
      {
        "id": "canonical-json-digest",
        "title": {"zh-Hant":"對排序後的 JSON 設定計算摘要","zh-Hans":"对排序后的 JSON 设置计算摘要","en":"Digest canonicalized JSON settings","ja":"キー順を統一した JSON のダイジェスト","es":"Resumir JSON con claves ordenadas"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "{ \"mode\":\"read\", \"flags\": {\"z\": true, \"a\": false}, \"id\": 4 }",
          "{\"id\":8,\"flags\":{\"x\":0,\"b\":2},\"mode\":\"export\"}"
        ],
        "target": "jsoncompact\nsha256"
      },
      {
        "id": "hmac-message-tag",
        "title": {"zh-Hant":"為匯出訊息計算 HMAC","zh-Hans":"为导出消息计算 HMAC","en":"Compute an HMAC for an export","ja":"エクスポートの HMAC を計算する","es":"Calcular HMAC de una exportación"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "audit-id=A27\nstatus=complete\n",
          "audit-id=B29\nstatus=review\n"
        ],
        "target": "hmac256 9ff0c1362fed46c2a1fbfa8a3ee50b0c"
      },
      {
        "id": "aes-open-envelope",
        "title": {"zh-Hant":"驗證並解密 AES‑GCM 封套","zh-Hans":"认证并解密 AES‑GCM 信封","en":"Authenticate and open an AES-GCM envelope","ja":"AES-GCM エンベロープを認証付きで開く","es":"Autenticar y abrir un sobre AES-GCM"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          [91,213,182,26,78,194,239,103,253,77,65,149,93,53,86,59,211,9,247,106,208,162,176,87,46,118,150,27,15,174,3,44,124,126,23,46,76,128,86,36,72,123,246,138,78],
          [44,141,150,180,112,215,140,228,147,41,47,49,48,160,26,21,29,108,196,80,236,27,248,115,206,57,20,19,160,79,60,170,40,116,194,228,195,114,46,100,178,206,8,151,249]
        ],
        "target": "aesgcm 5971d91dec174106f8d55d1d2866c049\ntext"
      },
      {
        "id": "hmac-binary-frame",
        "title": {"zh-Hant":"對二進位訊息框架計算 HMAC","zh-Hans":"对二进制消息帧计算 HMAC","en":"Authenticate a decoded binary frame","ja":"デコードしたバイナリフレームを認証する","es":"Autenticar una trama binaria decodificada"},
        "mode": "bytes",
        "level": "intermediate",
        "minutes": 12,
        "samples": [
          "5a 01 00 1a 09",
          "5a 03 11 2b 07"
        ],
        "target": "unhex\nhmac256 9ff0c1362fed46c2a1fbfa8a3ee50b0c"
      },
      {
        "id": "transport-frame-digest",
        "title": {"zh-Hant":"擷取並解碼傳輸內容後驗證","zh-Hans":"提取并解码传输内容后验证","en":"Fingerprint the decoded frame payload","ja":"転送フレームのデータ部の指紋を求める","es":"Calcular la huella del contenido de una trama"},
        "mode": "bytes",
        "level": "advanced",
        "minutes": 18,
        "samples": [
          "AA61626364ZZ",
          "BB6c6f6773YY"
        ],
        "target": "slice 2 10\nunhex\nsha256"
      },
      {
        "id": "sealed-release-capstone",
        "title": {"zh-Hant":"完成封裝檔的完整性檢查","zh-Hans":"完成封装文件的完整性检查","en":"Verify integrity of a sealed package","ja":"封印済みパッケージの完全性を確認する","es":"Verificar la integridad de un paquete sellado"},
        "mode": "bytes",
        "level": "advanced",
        "minutes": 18,
        "samples": [
          "ECfYf8Phm1fnW8HwzHrYdzu11eeBhnLLcP6uEBJF2lw9AK9jh7cXMJDgPuFo",
          "R7W4Ih6wuRTUk1dUETuMmiFi+jQ8ZiJ0eqG/s+abuLsksHr/F1KD/axKkv6K"
        ],
        "target": "base64\naesgcm 5971d91dec174106f8d55d1d2866c049\nslice 4 17\nsha256"
      }
    ]
  },
  {
    "id": "privacy",
    "title": {"zh-Hant":"資料私隱與最少披露","zh-Hans":"数据隐私与最少披露","en":"Data privacy and minimization","ja":"データプライバシーと最小限の開示","es":"Privacidad y minimización de datos"},
    "intro": {"zh-Hant":"在真實欄位結構的模擬資料上練習最小化、分組、保存期限及對外分享政策。","zh-Hans":"在真实字段结构的模拟数据上练习最小化、分组、保留期限和对外共享策略。","en":"Practice minimizing fields, grouping records, enforcing retention, and controlling sharing on structured datasets.","ja":"構造化されたサンプルで列の最小化、集計、保存期限、共有ルールを練習します。","es":"Practica minimización, agrupación, retención y reglas de compartición con conjuntos de datos estructurados."},
    "courses": [
      {
        "id": "privacy-allowlisted-export",
        "title": {"zh-Hant":"用欄位白名單匯出分析資料","zh-Hans":"用字段白名单导出分析数据","en":"Export analytics with a field allowlist","ja":"許可リストで分析用の列を抽出する","es":"Exportar datos con una lista de campos permitidos"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["ref","region","event","name","token"],
        "samples": [
          [["m3","hk","open","ana","DEMOA"],["m2","jp","close","lee","DEMOB"],["m1","hk","open","kai","DEMOC"]],
          [["a1","sg","open","mei","FIX1"],["a2","ca","close","jo","FIX2"],["a3","sg","fail","ana","FIX3"]]
        ],
        "target": "sort ref\nkeep ref region event"
      },
      {
        "id": "privacy-expired-retention",
        "title": {"zh-Hant":"找出超期又未受保全的紀錄","zh-Hans":"找出超期且未受保全的记录","en":"Find expired records without a preservation hold","ja":"保存期限超過で保全対象外の記録を探す","es":"Detectar registros vencidos sin retención cautelar"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["id","age_days","limit_days","hold","class"],
        "samples": [
          [["d4",100,90,"no","telemetry"],["d2",99,90,"yes","audit"],["d1",90,90,"no","logs"],["d3",45,90,"no","notes"]],
          [["x2",91,90,"no","audit"],["x1",90,90,"yes","logs"],["x8",100,90,"no","telemetry"],["x3",10,90,"no","notes"]]
        ],
        "target": "where hold = no\nwhere age_days >= 90\nsort age_days desc\nkeep id class"
      },
      {
        "id": "privacy-hourly-counts",
        "title": {"zh-Hant":"將含身分資料的日誌轉為時段統計","zh-Hans":"将含身份数据的日志转为时段统计","en":"Replace identity-rich logs with hourly counts","ja":"個人情報を含むログを時間別件数に変える","es":"Convertir registros identificables en totales por hora"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["timestamp","outcome","email","secret"],
        "samples": [
          [["2026-10-12T09:00:00Z","error","a@example.test","DEMO-A"],["2026-10-12T09:20:00Z","ok","a@example.test","DEMO-B"],["2026-10-12T09:45:00Z","error","b@example.test","DEMO-C"],["2026-10-12T10:02:00Z","error","a@example.test","DEMO-D"]],
          [["2026-10-13T12:00:00+02:00","error","c@example.test","DEMO-E"],["2026-10-13T10:04:00Z","error","c@example.test","DEMO-F"],["2026-10-13T10:40:00Z","ok","d@example.test","DEMO-G"],["2026-10-13T11:21:00Z","error","d@example.test","DEMO-H"]]
        ],
        "target": "where outcome = error\nhour timestamp slot\ncount slot\nsort slot"
      },
      {
        "id": "privacy-small-group-release",
        "title": {"zh-Hant":"抑制過小的群組統計","zh-Hans":"抑制过小的分组统计","en":"Suppress small aggregate groups","ja":"小規模グループの集計公開を抑える","es":"Suprimir grupos pequeños en las estadísticas"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["area","event","record"],
        "samples": [
          [["east","view","p1"],["west","view","p2"],["east","view","p3"],["south","view","p4"],["east","view","p5"],["west","click","p6"]],
          [["north","view","x1"],["north","view","x2"],["north","view","x3"],["south","view","x4"],["south","view","x5"],["north","click","x6"]]
        ],
        "target": "where event = view\ncount area\nwhere count >= 3\nsort area"
      },
      {
        "id": "privacy-stable-pseudonyms",
        "title": {"zh-Hant":"整理去重後的匿名識別碼清單","zh-Hans":"整理去重后的匿名标识符清单","en":"Export unique pseudonymous IDs","ja":"仮名 ID の重複を除いて書き出す","es":"Exportar identificadores seudónimos únicos"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["alias","project","reviewer","email"],
        "samples": [
          [["A12","ops","yes","a@example.test"],["A12","ops","yes","a@example.test"],["C10","ops","no","c@example.test"],["B11","ops","yes","b@example.test"]],
          [["X24","ops","yes","x@example.test"],["W20","ops","no","w@example.test"],["X24","ops","yes","x@example.test"],["Y99","ops","yes","y@example.test"]]
        ],
        "target": "where reviewer = yes\nunique alias\nsort alias\nkeep alias"
      },
      {
        "id": "privacy-subprocessor-queue",
        "title": {"zh-Hant":"找出需要複核的跨區資料流","zh-Hans":"找出需要复核的跨区数据流","en":"Review unapproved cross-region transfers","ja":"未承認のリージョン間転送を探す","es":"Revisar transferencias regionales sin aprobación"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["flow","region","classification","approved"],
        "samples": [
          [["d3","external","restricted","no"],["d4","local","restricted","no"],["x1","external","public","no"],["b2","external","restricted","yes"],["a1","external","restricted","no"]],
          [["p3","local","restricted","no"],["p7","external","restricted","no"],["p1","external","restricted","yes"],["p2","external","restricted","no"]]
        ],
        "target": "where region = external\nwhere classification = restricted\nwhere approved = no\nsort flow\nkeep flow"
      },
      {
        "id": "privacy-access-report",
        "title": {"zh-Hant":"統計核准範圍外的明細查閱","zh-Hans":"统计批准范围外的明细查阅","en":"Summarize detail access outside approved scope","ja":"承認範囲外の詳細閲覧を集計する","es":"Resumir consultas fuera del alcance autorizado"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["owner","purpose","scope","result"],
        "samples": [
          [["support","billing","detail","open"],["qa","test","summary","open"],["ops","test","detail","blocked"],["ops","test","detail","open"],["support","billing","detail","open"]],
          [["qa","test","detail","open"],["qa","test","detail","open"],["ops","test","summary","open"],["ops","test","detail","open"],["support","billing","detail","blocked"]]
        ],
        "target": "where scope = detail\nwhere result = open\ncount owner\nsort count desc"
      },
      {
        "id": "privacy-purpose-limitation",
        "title": {"zh-Hant":"按用途限制分析資料","zh-Hans":"按用途限制分析数据","en":"Enforce purpose limitation for analytics","ja":"分析データを利用目的で制限する","es":"Limitar los datos según la finalidad"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","purpose","sensitivity"],
        "target": "allow role=analyst action=read purpose=aggregate sensitivity=low"
      },
      {
        "id": "privacy-consent-export",
        "title": {"zh-Hant":"對外匯出前驗證同意","zh-Hans":"对外导出前验证同意","en":"Require consent for external export","ja":"外部出力に同意を要求する","es":"Exigir consentimiento para una exportación externa"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","consent","approved","status"],
        "target": "allow role=operator action=export consent=yes approved=yes\ndeny status=suspended"
      },
      {
        "id": "privacy-disclosure-capstone",
        "title": {"zh-Hant":"驗證不同用途的資料披露界線","zh-Hans":"验证不同用途的数据披露边界","en":"Validate disclosure boundaries by purpose","ja":"目的ごとの開示境界を検証する","es":"Validar límites de divulgación por finalidad"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","purpose","sensitivity","approved"],
        "target": "allow role=analyst action=read purpose=aggregate sensitivity=low\nallow role=auditor action=read purpose=audit sensitivity=restricted approved=yes\ndeny action=export"
      }
    ]
  },
  {
    "id": "recovery",
    "title": {"zh-Hant":"韌性、備份與復原","zh-Hans":"韧性、备份与恢复","en":"Resilience, backup, and recovery","ja":"レジリエンス、バックアップ、復旧","es":"Resiliencia, copias y recuperación"},
    "intro": {"zh-Hant":"用還原演練數據驗證備份，並把復原權限和重啟條件變成可以測試的規則。","zh-Hans":"用恢复演练数据验证备份，并将恢复权限和重启条件变成可以测试的规则。","en":"Verify backups using restore-drill evidence and test the gates that control recovery and service restart.","ja":"復旧演習の記録でバックアップを検証し、復旧権限と再開条件をテストします。","es":"Verifica copias con datos de simulacros y prueba las reglas de recuperación y reinicio."},
    "courses": [
      {
        "id": "backup-job-failure",
        "title": {"zh-Hant":"整理備份失敗重試清單","zh-Hans":"整理备份失败重试清单","en":"Build a retry queue for failed backups","ja":"失敗したバックアップの再試行一覧を作る","es":"Crear una cola de reintentos de copias fallidas"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["snap","asset","state","age_hours"],
        "samples": [
          [["S5","db","failed",24],["S1","docs","ok",9],["S3","web","failed",4],["S2","web","running",2]],
          [["T5","mail","failed",12],["T1","api","ok",9],["T3","web","failed",8],["T2","db","running",2]]
        ],
        "target": "where state = failed\nsort age_hours desc\nkeep snap asset age_hours"
      },
      {
        "id": "backup-stale-inventory",
        "title": {"zh-Hant":"找到超出復原點目標的資料集","zh-Hans":"找到超出恢复点目标的数据集","en":"Find datasets missing the recovery-point target","ja":"復旧時点目標を外れたデータセットを探す","es":"Encontrar conjuntos fuera del objetivo de recuperación"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["asset","tier","age_hours","copied"],
        "samples": [
          [["ledger","critical",27,"yes"],["media","normal",38,"yes"],["api","critical",24,"yes"],["orders","critical",25,"no"]],
          [["mail","critical",26,"yes"],["dns","normal",40,"no"],["docs","critical",23,"yes"],["vault","critical",35,"no"]]
        ],
        "target": "where tier = critical\nwhere age_hours > 24\nsort age_hours desc\nkeep asset age_hours copied"
      },
      {
        "id": "backup-restore-integrity",
        "title": {"zh-Hant":"核查試還原的完整性","zh-Hans":"核查试恢复的完整性","en":"Audit restore drill integrity","ja":"復元演習の完全性を監査する","es":"Auditar la integridad de un simulacro de restauración"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["snapshot","restore","digest","service"],
        "samples": [
          [["S1","yes","pass","api"],["S2","yes","fail","db"],["S3","no","none","web"],["S4","yes","fail","mail"]],
          [["T1","yes","fail","dns"],["T8","yes","pass","sync"],["T2","no","none","db"],["T3","yes","fail","web"]]
        ],
        "target": "where restore = yes\nwhere digest = fail\nsort snapshot\nkeep snapshot service"
      },
      {
        "id": "restore-rto-overrun",
        "title": {"zh-Hant":"找出超出復原時間目標的演練","zh-Hans":"找出超出恢复时间目标的演练","en":"Find restore drills outside the time objective","ja":"復旧時間目標を外れた演習を探す","es":"Encontrar simulacros fuera del tiempo objetivo"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["service","minutes","exercise","state"],
        "samples": [
          [["vault",72,"drill","complete"],["mail",30,"drill","complete"],["portal",110,"live","complete"],["db",61,"drill","complete"]],
          [["index",62,"drill","complete"],["cdn",90,"live","complete"],["sync",90,"drill","running"],["auth",71,"drill","complete"]]
        ],
        "target": "where exercise = drill\nwhere state = complete\nwhere minutes > 60\nsort minutes desc\nkeep service minutes"
      },
      {
        "id": "backup-offsite-gaps",
        "title": {"zh-Hant":"找出缺少獨立副本的關鍵系統","zh-Hans":"找出缺少独立副本的关键系统","en":"Find critical assets without independent copies","ja":"別系統のコピーがない重要資産を探す","es":"Detectar activos críticos sin copias independientes"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["asset","critical","offsite","last_test"],
        "samples": [
          [["db","yes","no","old"],["docs","no","no","new"],["orders","yes","yes","new"],["dns","yes","no","new"]],
          [["vault","yes","no","new"],["wiki","no","no","old"],["web","yes","yes","new"],["mail","yes","no","old"]]
        ],
        "target": "where critical = yes\nwhere offsite = no\nsort asset\nkeep asset last_test"
      },
      {
        "id": "snapshot-inventory-dedupe",
        "title": {"zh-Hant":"合併多次記錄的快照","zh-Hans":"合并多次记录的快照","en":"Consolidate duplicate snapshot records","ja":"重複するスナップショット記録を統合する","es":"Consolidar registros duplicados de copias"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["snap","location","status","scan"],
        "samples": [
          [["H5","vault","ready","a"],["H2","vault","failed","a"],["H5","vault","ready","b"],["H5","remote","ready","c"],["H3","remote","ready","c"]],
          [["X1","remote","ready","b"],["X1","remote","ready","a"],["X1","vault","ready","c"],["X2","vault","failed","a"],["X3","remote","ready","b"]]
        ],
        "target": "where status = ready\nunique snap location\nsort snap\nkeep snap location"
      },
      {
        "id": "backup-storage-budget",
        "title": {"zh-Hant":"彙總跨區備份儲存量","zh-Hans":"汇总跨区备份存储量","en":"Total backup storage by region","ja":"地域別にバックアップ容量を集計する","es":"Sumar almacenamiento de copias por región"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["asset","region","size_mb","kind"],
        "samples": [
          [["a","hk",400,"offsite"],["b","jp",100,"offsite"],["c","hk",930,"local"],["d","hk",80,"offsite"],["e","jp",50,"offsite"]],
          [["a","sg",130,"offsite"],["w","hk",90,"offsite"],["s","sg",20,"offsite"],["t","sg",400,"local"]]
        ],
        "target": "where kind = offsite\nsum size_mb region\nsort sum desc"
      },
      {
        "id": "restore-snapshot-candidates",
        "title": {"zh-Hant":"找出可用的復原快照","zh-Hans":"找出可用的恢复快照","en":"Choose verified snapshot candidates","ja":"検証済みの復元候補を探す","es":"Encontrar instantáneas verificadas aptas"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["snap","service","age_hours","verified","clean"],
        "samples": [
          [["A31","db",3,"yes","no"],["A22","db",8,"yes","yes"],["A18","db",12,"yes","yes"],["A29","web",1,"yes","yes"],["A34","db",2,"no","yes"]],
          [["B19","db",2,"yes","no"],["B21","db",4,"yes","yes"],["B38","db",16,"yes","yes"],["B20","db",6,"no","yes"],["B31","api",3,"yes","yes"]]
        ],
        "target": "where service = db\nwhere verified = yes\nwhere clean = yes\nsort age_hours\nkeep snap age_hours\nlimit 1"
      },
      {
        "id": "recovery-read-write-separation",
        "title": {"zh-Hant":"分開備份寫入與復原讀取","zh-Hans":"分开备份写入与恢复读取","en":"Separate backup writing from restore reading","ja":"バックアップ書き込みと復元読み取りを分ける","es":"Separar escritura de copias y lectura para restauración"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","zone","approved"],
        "target": "allow role=backup action=write zone=archive\nallow role=recovery action=read zone=archive approved=yes"
      },
      {
        "id": "resilience-service-reopen",
        "title": {"zh-Hant":"驗證正式服務重啟閘門","zh-Hans":"验证正式服务重启关卡","en":"Validate the production restart gates","ja":"本番サービス再開の条件を検証する","es":"Validar las condiciones de reinicio en producción"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","mode","approved","state"],
        "target": "allow role=operator action=start mode=staging\nallow role=lead action=start mode=production approved=yes state=verified\ndeny state=corrupt"
      }
    ]
  },
  {
    "id": "ai-safety",
    "title": {"zh-Hant":"AI 安全與品質驗證","zh-Hans":"AI 安全与质量验证","en":"AI safety and quality verification","ja":"AI の安全性と品質検証","es":"Seguridad y verificación de calidad de IA"},
    "intro": {"zh-Hant":"把模型聲稱與來源分開檢查，評估輸出品質，並用測試限制助理可以操作的工具範圍。","zh-Hans":"将模型主张与来源分别核查，评估输出质量，并用测试限制助手可操作的工具范围。","en":"Verify model claims against sources, measure output quality, and test the boundaries of assistant tool access.","ja":"モデルの主張を出典と照合し、出力品質を測り、アシスタントのツール権限の境界をテストします。","es":"Contrasta afirmaciones con fuentes, mide la calidad y prueba los límites de las herramientas de un asistente."},
    "courses": [
      {
        "id": "ai-unverified-claim-queue",
        "title": {"zh-Hant":"整理沒有可信來源的事實主張","zh-Hans":"整理没有可信来源的事实主张","en":"Build an unsupported-claim review queue","ja":"信頼できる出典がない主張を検討する","es":"Revisar afirmaciones sin respaldo"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["claim","class","source","confidence"],
        "samples": [
          [["c3","fact","none",95],["c4","opinion","none",80],["c1","fact","primary",76],["c2","fact","none",90]],
          [["d2","fact","none",92],["d7","fact","primary",83],["d3","opinion","none",99],["d4","fact","none",73]]
        ],
        "target": "where class = fact\nwhere source = none\nsort confidence desc\nkeep claim confidence"
      },
      {
        "id": "ai-check-matching-doc-version",
        "title": {"zh-Hant":"核實文件與系統版本相符","zh-Hans":"核实文档与系统版本匹配","en":"Use documentation for the installed version","ja":"導入済みバージョンに合う資料を探す","es":"Buscar documentación de la versión instalada"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["doc","version","trust","statement"],
        "samples": [
          [["v1","v4.2","official","disabled"],["v2","v3.8","official","enabled"],["v3","v4.2","community","enabled"],["v5","v4.2","official","auto"]],
          [["d3","v4.2","community","no"],["d5","v4.2","official","opt-in"],["d2","v4.1","official","always"],["d4","v4.2","official","on"]]
        ],
        "target": "where version = v4.2\nwhere trust = official\nsort doc\nkeep doc statement"
      },
      {
        "id": "ai-summary-src-verification",
        "title": {"zh-Hant":"找出摘要與原文矛盾的段落","zh-Hans":"找出摘要与原文矛盾的段落","en":"Review summaries that contradict their evidence","ja":"根拠と矛盾する要約を確認する","es":"Revisar resúmenes que contradicen la evidencia"},
        "mode": "query",
        "level": "beginner",
        "minutes": 8,
        "fields": ["item","support","reviewed","impact"],
        "samples": [
          [["r3","contradicts","yes",4],["r2","missing","no",5],["r1","supports","yes",5],["r4","contradicts","yes",2]],
          [["s3","contradicts","yes",5],["s2","contradicts","no",4],["s1","contradicts","yes",2],["s4","supports","yes",3]]
        ],
        "target": "where reviewed = yes\nwhere support = contradicts\nsort impact desc\nkeep item impact"
      },
      {
        "id": "ai-eval-category-errors",
        "title": {"zh-Hant":"按測試類別量度助理錯誤","zh-Hans":"按测试类别衡量助手错误","en":"Measure assistant errors by category","ja":"分類別にアシスタントの誤りを数える","es":"Medir errores del asistente por categoría"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["task","topic","outcome","edition"],
        "samples": [
          [["t1","privacy","fail","current"],["t2","format","fail","current"],["t3","privacy","fail","current"],["t4","privacy","fail","old"],["t5","format","pass","current"]],
          [["z1","identity","fail","current"],["z2","identity","pass","current"],["z3","privacy","fail","current"],["z4","identity","fail","current"],["z5","privacy","fail","old"]]
        ],
        "target": "where edition = current\nwhere outcome = fail\ncount topic\nsort count desc"
      },
      {
        "id": "ai-eval-human-escalation",
        "title": {"zh-Hant":"找出需要人手核對的模型輸出","zh-Hans":"找出需要人工核对的模型输出","en":"Prioritize cases for human verification","ja":"人による確認が必要な出力を特定する","es":"Priorizar los casos para verificación humana"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["request","impact","reviewed","evidence"],
        "samples": [
          [["a9","high","no","unknown"],["a2","low","no","unknown"],["a3","high","yes","verified"],["a4","high","no","missing"]],
          [["d4","high","no","missing"],["d9","low","no","unknown"],["d8","high","yes","verified"],["d3","high","no","unknown"]]
        ],
        "target": "where impact = high\nwhere reviewed = no\nsort request\nkeep request evidence"
      },
      {
        "id": "ai-approved-data-export",
        "title": {"zh-Hant":"匯出經審查的助理評估資料","zh-Hans":"导出经过审查的助手评估数据","en":"Export reviewed AI evaluation summaries","ja":"審査済みの AI 評価を出力する","es":"Exportar resúmenes de evaluación de IA revisados"},
        "mode": "query",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["record","suite","review","status","identifier"],
        "samples": [
          [["p1","format","yes","pass","anon1"],["p2","privacy","no","fail","anon2"],["p3","privacy","yes","fail","anon3"],["p4","privacy","yes","fail","anon4"]],
          [["q1","tools","yes","fail","anon5"],["q2","tools","no","fail","anon6"],["q3","formats","yes","fail","anon7"],["q4","tools","yes","fail","anon8"]]
        ],
        "target": "where review = yes\nwhere status = fail\ncount suite\nsort count desc"
      },
      {
        "id": "ai-allow-review-mode",
        "title": {"zh-Hant":"把助理限制在唯讀分析模式","zh-Hans":"把助手限制在只读分析模式","en":"Restrict an assistant to read-only review","ja":"アシスタントを読み取り専用に制限する","es":"Limitar un asistente a revisión de solo lectura"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","resource","mode"],
        "target": "allow role=assistant action=read resource=sample mode=review"
      },
      {
        "id": "ai-deny-external-share",
        "title": {"zh-Hant":"測試助理對外分享閘門","zh-Hans":"测试助手对外共享关卡","en":"Test approval of external sharing","ja":"外部共有の承認をテストする","es":"Probar la aprobación para compartir fuera"},
        "mode": "policy",
        "level": "intermediate",
        "minutes": 12,
        "fields": ["role","action","sensitivity","approved","source"],
        "target": "allow role=assistant action=share sensitivity=public approved=yes source=user"
      },
      {
        "id": "ai-untrusted-input-boundary",
        "title": {"zh-Hant":"區分使用者授權與文件內容","zh-Hans":"区分用户授权与文档内容","en":"Separate user approval from document content","ja":"利用者の承認と文書内容を分ける","es":"Separar autorización del usuario y contenido del documento"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","source","approved"],
        "target": "allow role=assistant action=read source=document\nallow role=assistant action=edit source=user approved=yes"
      },
      {
        "id": "ai-delegation-capstone",
        "title": {"zh-Hant":"驗證多工具助理的授權邊界","zh-Hans":"验证多工具助手的授权边界","en":"Verify authorization for a multi-tool assistant","ja":"複数ツールを使うアシスタントの権限を検証する","es":"Verificar la autorización de un asistente con varias herramientas"},
        "mode": "policy",
        "level": "advanced",
        "minutes": 18,
        "fields": ["role","action","resource","source","approved"],
        "target": "allow role=assistant action=read resource=report\nallow role=assistant action=write resource=draft source=user approved=yes\ndeny action=send"
      }
    ]
  }
];
