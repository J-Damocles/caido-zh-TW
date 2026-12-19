/* ============================================================
 * Caido 繁體中文 (zh-TW) 介面腳本  —  社群 DIY，非官方
 * ------------------------------------------------------------
 * 原理：以「整段文字完全相符」的方式，把 UI 文字換成繁中。
 *   - 只替換在對照表 DICT 裡、且「去頭尾空白後完全相等」的文字節點，
 *     所以封包內容 (GET、example.com、JSON key…) 不會被誤翻。
 *   - 另外主動避開編輯器 / 封包檢視 / 輸入框等區域 (見 SKIP_SELECTOR)。
 *   - 用 MutationObserver 監看動態渲染，換頁、開對話框也會自動翻。
 * 還原：把本腳本從 Settings → Developer → Custom JavaScript 清空即可。
 * 更新 Caido 後若有新字串沒翻到，補進 DICT 即可。
 * ============================================================ */
(() => {
  "use strict";

  const DICT = {
    // ---- 左側主導覽 / 頁面 ----
    "HTTP History": "HTTP 紀錄",
    "WS History": "WS 紀錄",
    "Intercept": "攔截",
    "Search": "搜尋",
    "Replay": "重放 (Replay)",
    "Automate": "自動化 (Automate)",
    "Match & Replace": "比對與取代",
    "Convert": "轉換",
    "Findings": "發現項目",
    "Sitemap": "網站地圖",
    "Scope": "範圍 (Scope)",
    "Scopes": "範圍 (Scope)",
    "Filters": "篩選器",
    "Workflows": "工作流程",
    "Plugins": "外掛",
    "Files": "檔案",
    "Environment": "環境",
    "Environments": "環境",
    "Exports": "匯出項目",
    "Backups": "備份",
    "Projects": "專案",
    "Project": "專案",
    "Assistant": "AI 助理",
    "AI Assistant": "AI 助理",
    "Workspace": "工作區",
    "Tasks": "工作",
    "Logs": "日誌",
    "Tools": "工具",
    "Learn": "學習",
    "Overview": "總覽",

    // ---- 設定分類 ----
    "Settings": "設定",
    "User Settings": "使用者設定",
    "Project Settings": "專案設定",
    "Instance Settings": "實例設定",
    "Developer Settings": "開發者設定",
    "Appearance": "外觀",
    "Shortcuts": "快捷鍵",
    "Import & Export": "匯入與匯出",
    "Websockets": "WebSocket",
    "Startup": "啟動",
    "Rendering": "渲染",
    "Network": "網路",
    "Network Stack": "網路堆疊",
    "Network Properties": "網路屬性",
    "Network properties": "網路屬性",
    "Certificate": "憑證",
    "Analytics": "使用分析",
    "Providers": "供應商",
    "AI Providers": "AI 供應商",
    "AI Models": "AI 模型",
    "Models": "模型",
    "Model": "模型",
    "Custom JavaScript": "自訂 JavaScript",
    "Custom CSS": "自訂 CSS",
    "Advanced": "進階",
    "Advanced options": "進階選項",
    "Troubleshooting": "疑難排解",
    "Misc": "其他",
    "Misc Settings": "其他設定",
    "General Configuration": "一般設定",
    "Configuration": "設定",
    "Preferences": "偏好設定",

    // ---- 外觀 / 版面 ----
    "Language": "語言",
    "Display language of the interface.": "介面顯示語言。",
    "Layout orientation": "版面方向",
    "Layout orientation of the interface": "介面的版面方向",
    "Horizontal": "水平",
    "Vertical": "垂直",
    "Sidebar": "側邊欄",
    "Sidebar Position": "側邊欄位置",
    "Sidebar position": "側邊欄位置",
    "Position of the sidebar": "側邊欄的位置",
    "Sidebar layout": "側邊欄版面",
    "Sidebar layout and position": "側邊欄版面與位置",
    "Left": "靠左",
    "Right": "靠右",
    "Color Scheme": "色彩主題",
    "Choose light, dark, or your system appearance": "選擇淺色、深色或跟隨系統",
    "Light": "淺色",
    "Dark": "深色",
    "System": "跟隨系統",
    "UI Font Family": "介面字型",
    "UI Font Size": "介面字型大小",
    "Editor Font Size": "編輯器字型大小",
    "Font family of the interface": "介面字型",
    "Font size of the interface": "介面字型大小",
    "Font size of the editor": "編輯器字型大小",
    "Select a Font family": "選擇字型",
    "Customize how Caido looks and feels.": "自訂 Caido 的外觀與操作感。",
    "Customize sidebar": "自訂側邊欄",
    "Customize your keyboard shortcuts.": "自訂你的鍵盤快捷鍵。",
    "Reset Layout & UI": "重設版面與介面",
    "Reset to defaults": "重設為預設值",
    "Reset to default position": "重設為預設位置",

    // ---- 通用動作按鈕 ----
    "Save": "儲存",
    "Save to file": "存成檔案",
    "Save as preset": "存成預設組",
    "Save query": "儲存查詢",
    "Save layout": "儲存版面",
    "Save name": "儲存名稱",
    "Cancel": "取消",
    "Cancel editing": "取消編輯",
    "Cancel search": "取消搜尋",
    "Delete": "刪除",
    "Delete...": "刪除…",
    "Delete all...": "全部刪除…",
    "Delete selected": "刪除選取項",
    "Deleting...": "刪除中…",
    "Remove": "移除",
    "Remove item": "移除項目",
    "Close": "關閉",
    "Close All": "全部關閉",
    "Close Others": "關閉其他",
    "Close tab": "關閉分頁",
    "Close search": "關閉搜尋",
    "Close to the Left": "關閉左側",
    "Close to the Right": "關閉右側",
    "Close Connection": "關閉連線",
    "Force Close Connection": "強制關閉連線",
    "Add": "新增",
    "Add Item": "新增項目",
    "Add Rule": "新增規則",
    "Add a rule": "新增規則",
    "Add Node": "新增節點",
    "Add a Node": "新增節點",
    "Add Plugin": "新增外掛",
    "Add Proxy": "新增代理",
    "Add Key": "新增金鑰",
    "Add Param": "新增參數",
    "Add model": "新增模型",
    "Add custom model": "新增自訂模型",
    "Add session": "新增工作階段",
    "Add a session": "新增工作階段",
    "Add scopes": "新增範圍",
    "Add in Scope": "加入範圍內",
    "Add out of Scope": "加入範圍外",
    "Add new environment": "新增環境",
    "Edit": "編輯",
    "Edit name": "編輯名稱",
    "Edit & resend": "編輯並重送",
    "Rename": "重新命名",
    "Duplicate": "複製一份",
    "Copy": "複製",
    "Copy URL": "複製網址",
    "Copy ID": "複製 ID",
    "Copy Path": "複製路徑",
    "Copy path": "複製路徑",
    "Copy as cURL": "複製為 cURL",
    "Copy code": "複製程式碼",
    "Copy to clipboard": "複製到剪貼簿",
    "Copy selected": "複製選取項",
    "Copy message": "複製訊息",
    "Copy output": "複製輸出",
    "Copy hostname": "複製主機名稱",
    "Copied to clipboard": "已複製到剪貼簿",
    "Copied URL to clipboard": "已複製網址到剪貼簿",
    "Paste": "貼上",
    "Paste from file": "從檔案貼上",
    "Cut": "剪下",
    "Undo": "復原",
    "Undo changes": "復原變更",
    "Redo": "重做",
    "Revert changes": "還原變更",
    "Reset": "重設",
    "Refresh": "重新整理",
    "Reload page": "重新載入頁面",
    "Reload Window": "重新載入視窗",
    "Apply": "套用",
    "Continue": "繼續",
    "Submit": "送出",
    "Send": "送出",
    "Send Request": "送出請求",
    "Send Message": "送出訊息",
    "Send a message": "傳送訊息",
    "Send Feedback": "提供回饋",
    "Send to Replay": "送到 Replay",
    "Send to Automate": "送到 Automate",
    "Send to Findings": "送到發現項目",
    "Run": "執行",
    "Run workflow": "執行工作流程",
    "Run Workflow on Match": "比對符合時執行工作流程",
    "Stop": "停止",
    "Start": "開始",
    "Pause": "暫停",
    "Resume": "繼續執行",
    "Retry": "重試",
    "Try again": "再試一次",
    "Regenerate": "重新產生",
    "Generate": "產生",
    "Create": "建立",
    "Create project": "建立專案",
    "Create a project": "建立專案",
    "Create a session": "建立工作階段",
    "Create a workflow": "建立工作流程",
    "Import": "匯入",
    "Export": "匯出",
    "Export all": "全部匯出",
    "Export settings": "匯出設定",
    "Export findings": "匯出發現項目",
    "Download": "下載",
    "Download All": "全部下載",
    "Download Logs": "下載日誌",
    "Download now": "立即下載",
    "Upload": "上傳",
    "Install": "安裝",
    "Install now": "立即安裝",
    "Installing...": "安裝中…",
    "Installed": "已安裝",
    "Uninstall": "解除安裝",
    "Uninstalling...": "解除安裝中…",
    "Update": "更新",
    "Update available": "有可用更新",
    "Updating...": "更新中…",
    "Upgrade": "升級",
    "Upgrade now": "立即升級",
    "Upgrade Now": "立即升級",
    "Connect": "連線",
    "Disable": "停用",
    "Enable": "啟用",
    "Restore": "還原",
    "Restoring": "還原中",
    "Confirm": "確認",
    "Yes": "是",
    "No": "否",
    "Yes, delete": "是，刪除",
    "Yes, clear": "是，清除",
    "Yes, convert": "是，轉換",
    "Ok": "確定",
    "Done": "完成",
    "Back": "返回",
    "Next": "下一步",
    "Previous": "上一步",
    "Continue as guest": "以訪客身分繼續",
    "Dismiss": "關閉",
    "Maybe later": "稍後再說",
    "I'll do it later": "我稍後再處理",
    "Do not show this again": "不要再顯示",
    "Select": "選擇",
    "Select all": "全選",
    "Unselect all": "取消全選",
    "Deselect": "取消選取",
    "Select view": "選擇檢視",
    "Select an option": "選擇一個選項",
    "Clear": "清除",
    "Clear logs": "清除日誌",
    "Clear Logs": "清除日誌",
    "Clear all interactions?": "清除所有互動紀錄？",
    "Show": "顯示",
    "Hide": "隱藏",
    "Show details": "顯示詳細資料",
    "Hide details": "隱藏詳細資料",
    "Show more": "顯示更多",
    "Show less": "顯示較少",
    "Show changes": "顯示變更",
    "Hide changes": "隱藏變更",
    "Show in browser": "在瀏覽器中顯示",
    "Pin": "釘選",
    "Unpin": "取消釘選",
    "Pin to top": "釘選到最上方",
    "More actions": "更多動作",
    "Options": "選項",
    "Actions": "動作",

    // ---- 請求 / 回應相關 ----
    "Request": "請求",
    "Requests": "請求",
    "Response": "回應",
    "Responses": "回應",
    "Request Body": "請求主體",
    "Response Body": "回應主體",
    "Request Header": "請求標頭",
    "Response Header": "回應標頭",
    "Request Method": "請求方法",
    "Request Path": "請求路徑",
    "Request Query": "請求查詢字串",
    "Request Raw": "請求原始內容",
    "Response Raw": "回應原始內容",
    "Request ID": "請求 ID",
    "Response ID": "回應 ID",
    "Response Length": "回應長度",
    "Response Status Code": "回應狀態碼",
    "Response Time (ms)": "回應時間 (毫秒)",
    "Round-trip Time (ms)": "往返時間 (毫秒)",
    "Request Sent At": "請求送出時間",
    "Method": "方法",
    "Host": "主機",
    "Path": "路徑",
    "Path & Query": "路徑與查詢字串",
    "Query": "查詢字串",
    "Status": "狀態",
    "Status Codes": "狀態碼",
    "Body": "主體",
    "Header": "標頭",
    "Length": "長度",
    "Size": "大小",
    "Port": "連接埠",
    "Protocol": "通訊協定",
    "Address": "位址",
    "Source": "來源",
    "Sources": "來源",
    "Destination": "目的地",
    "Direction": "方向",
    "Target": "目標",
    "Sent": "已送出",
    "Sent At": "送出時間",
    "Created At": "建立時間",
    "Created at": "建立時間",
    "Updated At": "更新時間",
    "Installed At": "安裝時間",
    "Timestamp": "時間戳記",
    "Original Request": "原始請求",
    "Full response": "完整回應",
    "No Response": "無回應",
    "Could not load the request": "無法載入請求",
    "Could not load the response": "無法載入回應",
    "Waiting for a request...": "等待請求中…",
    "Waiting for a response...": "等待回應中…",
    "Select a request to view it here.": "選擇一筆請求以在此檢視。",
    "Select a request with a response to view it here.": "選擇一筆含回應的請求以在此檢視。",

    // ---- 攔截 / 轉發 ----
    "Forward": "轉發",
    "Forwarding": "轉發中",
    "Queuing": "佇列中",
    "Drop": "丟棄",
    "Drop Request/Response": "丟棄請求／回應",
    "Forward Request/Response": "轉發請求／回應",
    "Intercept traffic": "攔截流量",
    "Intercept Mode: Forwarding": "攔截模式：轉發",
    "Intercept Mode: Queuing": "攔截模式：佇列",
    "Choose what to intercept": "選擇要攔截的內容",
    "Toggle Proxy Interception": "切換代理攔截",

    // ---- 狀態 / 訊息 ----
    "Loading...": "載入中…",
    "Loading request": "載入請求中",
    "Loading response": "載入回應中",
    "Loading requests": "載入請求中",
    "Processing": "處理中",
    "Generating...": "產生中…",
    "Compressing...": "壓縮中…",
    "Please wait...": "請稍候…",
    "Almost there...": "快完成了…",
    "Connecting…": "連線中…",
    "Connection successful": "連線成功",
    "Connection failed": "連線失敗",
    "Success": "成功",
    "Failed": "失敗",
    "Error": "錯誤",
    "Error details": "錯誤詳情",
    "Warning": "警告",
    "Info": "資訊",
    "Information": "資訊",
    "Ready": "就緒",
    "Running": "執行中",
    "Started": "已開始",
    "Finished": "已完成",
    "Cancelled": "已取消",
    "Active": "啟用中",
    "Paused": "已暫停",
    "Unknown": "未知",
    "None": "無",
    "N/A": "不適用",
    "No results found.": "找不到結果。",
    "No Search Results": "沒有搜尋結果",
    "No data": "沒有資料",
    "No matches": "沒有符合項目",
    "No entries found": "找不到項目",
    "Try adjusting your search terms": "試著調整搜尋關鍵字",
    "Try adjusting your search terms.": "試著調整搜尋關鍵字。",

    // ---- 欄位 / 表單 ----
    "Name": "名稱",
    "Description": "說明",
    "Type": "類型",
    "Kind": "種類",
    "Value": "值",
    "Key": "鍵",
    "Key name": "鍵名稱",
    "Title": "標題",
    "Email": "電子郵件",
    "Password (optional)": "密碼（選填）",
    "Username (optional)": "使用者名稱（選填）",
    "Prefix": "前綴",
    "Suffix": "後綴",
    "Alias": "別名",
    "Identifier": "識別碼",
    "Group": "群組",
    "Section": "區段",
    "Level": "等級",
    "Term": "關鍵字",
    "Format": "格式",
    "State": "狀態",
    "Author": "作者",
    "Version": "版本",
    "License": "授權",
    "Licenses": "授權",
    "Website": "網站",
    "Contact": "聯絡方式",
    "Required": "必填",
    "Optional": "選填",
    "Default": "預設",
    "Custom": "自訂",
    "Global": "全域",
    "Enter name": "輸入名稱",
    "Enter name here": "在此輸入名稱",
    "Enter text here": "在此輸入文字",
    "Enter number here": "在此輸入數字",
    "Enter prefix": "輸入前綴",
    "Enter suffix": "輸入後綴",
    "Please enter a valid URL": "請輸入有效的網址",
    "Please specify a valid number": "請指定有效的數字",
    "Please specify a positive number": "請指定正數",

    // ---- Replay / Automate / 工作流程 ----
    "New Session": "新工作階段",
    "New Session from cURL": "從 cURL 建立工作階段",
    "New session from request": "從請求建立工作階段",
    "Session Options": "工作階段選項",
    "Session Token": "工作階段權杖",
    "Replay in browser": "在瀏覽器中重放",
    "Collection name": "收藏名稱",
    "Create New Collection": "建立新收藏",
    "Payload": "酬載 (Payload)",
    "Placeholder": "佔位符",
    "Add placeholder": "新增佔位符",
    "Clear placeholders": "清除佔位符",
    "Strategy": "策略",
    "Sequential": "依序",
    "Parallel": "平行",
    "Concurrency": "並行數",
    "Max retries": "最大重試次數",
    "Max redirects": "最大重新導向次數",
    "Delay (ms) between requests": "請求間延遲（毫秒）",
    "Delay (ms) before retry": "重試前延遲（毫秒）",
    "Follow redirection": "跟隨重新導向",
    "Error Handling": "錯誤處理",
    "Workflow": "工作流程",
    "Workflow Output": "工作流程輸出",
    "Workflow output": "工作流程輸出",
    "Run custom logic when specific events take place.": "在特定事件發生時執行自訂邏輯。",
    "Passive": "被動",
    "Convert Workflow": "轉換工作流程",
    "Describe your workflow": "描述你的工作流程",
    "Describe what the workflow should do...": "描述這個工作流程要做什麼…",
    "Generate workflow": "產生工作流程",

    // ---- Scope / 範圍 ----
    "In Scope": "範圍內",
    "Out of Scope": "範圍外",
    "In-scope": "範圍內",
    "In-scope only": "僅範圍內",
    "Included": "已納入",
    "Excluded": "已排除",
    "Included Hosts": "納入的主機",
    "Excluded Hosts": "排除的主機",
    "Create New Scope": "建立新範圍",
    "Unset Scope": "取消設定範圍",
    "How Scopes Work": "範圍如何運作",
    "What are Scopes?": "什麼是範圍？",

    // ---- 外掛 / 商店 ----
    "Browse plugin store": "瀏覽外掛商店",
    "Catalog": "目錄",
    "Community": "社群",
    "Official": "官方",
    "Installed browsers will show up here.": "已安裝的瀏覽器會顯示在這裡。",
    "No plugins found": "找不到外掛",
    "Your installed plugins": "你已安裝的外掛",
    "What are plugins?": "什麼是外掛？",
    "Request a Plugin": "請求新增外掛",

    // ---- 代理 / 憑證 / 網路 ----
    "HTTP Proxy": "HTTP 代理",
    "HTTP Proxies": "HTTP 代理",
    "SOCKS Proxies": "SOCKS 代理",
    "New HTTP Proxy": "新增 HTTP 代理",
    "New SOCKS Proxy": "新增 SOCKS 代理",
    "Upstream DNS": "上游 DNS",
    "Upstream Plugins": "上游外掛",
    "DNS Rewrites": "DNS 改寫",
    "New DNS Rewrite": "新增 DNS 改寫",
    "Redirect to static IP": "重新導向到靜態 IP",
    "Static IP": "靜態 IP",
    "Use static IP": "使用靜態 IP",
    "Use HTTPS": "使用 HTTPS",
    "Use default": "使用預設",
    "CA Certificate": "CA 憑證",
    "CA Certificate Setup": "CA 憑證設定",
    "CA Certificate Installation": "CA 憑證安裝",
    "Download CA Certificate": "下載 CA 憑證",
    "Download your CA certificate.": "下載你的 CA 憑證。",
    "Regenerate Certificate": "重新產生憑證",
    "Export Certificate": "匯出憑證",
    "Import Certificate": "匯入憑證",
    "Manage this instance's certificate.": "管理此實例的憑證。",
    "Browser Engine": "瀏覽器引擎",
    "Browser Launcher": "瀏覽器啟動器",
    "Launch browser": "啟動瀏覽器",
    "Launch a preconfigured browser": "啟動已設定好的瀏覽器",

    // ---- 備份 / 專案 / 匯出 ----
    "Create backup": "建立備份",
    "Download backup": "下載備份",
    "Backup file": "備份檔",
    "My project": "我的專案",
    "Default project": "預設專案",
    "Selected project": "已選取的專案",
    "Currently selected project": "目前選取的專案",
    "No project is currently selected": "目前未選取任何專案",
    "Save your projects": "儲存你的專案",
    "Manage your projects and backups": "管理你的專案與備份",
    "Create an export to get started.": "建立一個匯出以開始使用。",
    "As JSON": "以 JSON",
    "As CSV": "以 CSV",

    // ---- 分析 / 隱私 ----
    "Share privacy-safe usage data": "分享不含隱私的使用資料",
    "Share product usage analytics.": "分享產品使用分析。",
    "Privacy-Safe Usage Analytics": "不含隱私的使用分析",
    "Configure analytics settings.": "設定分析選項。",
    "What's collected": "會收集哪些資料",
    "What's never collected": "絕不會收集哪些資料",
    "See our Privacy Policy": "查看我們的隱私權政策",
    "Crash reports (stack traces, app version, OS)": "當機報告（堆疊追蹤、版本、作業系統）",

    // ---- AI ----
    "API Key": "API 金鑰",
    "Base URL": "基礎網址",
    "Base URL (optional)": "基礎網址（選填）",
    "Custom endpoint": "自訂端點",
    "Custom providers": "自訂供應商",
    "Custom AI providers": "自訂 AI 供應商",
    "Context window": "脈絡視窗",
    "Max output tokens": "最大輸出 token 數",
    "Temperature": "溫度 (Temperature)",
    "Reasoning": "推理",
    "Quality": "品質",
    "Structured output": "結構化輸出",
    "Connect the AI services you use.": "連接你使用的 AI 服務。",
    "Connect a provider with your own credentials.": "用你自己的憑證連接供應商。",
    "No AI providers configured": "尚未設定 AI 供應商",
    "Loading AI providers...": "載入 AI 供應商中…",

    // ---- 啟動 / 一般 ----
    "Configure the startup behavior of Caido.": "設定 Caido 的啟動行為。",
    "Configure websocket settings for the project.": "設定此專案的 WebSocket 選項。",
    "Last Used Project": "上次使用的專案",
    "Create multiple projects": "建立多個專案",

    // ---- 帳號 / 登入 ----
    "Log in": "登入",
    "Login": "登入",
    "Logout": "登出",
    "Sign in": "登入",
    "Sign in again": "重新登入",
    "Sign-in page": "登入頁面",
    "Open sign-in page": "開啟登入頁面",
    "Create an account": "建立帳號",
    "Profile": "個人檔案",
    "Credentials": "憑證",
    "Guest": "訪客",
    "Anonymous user": "匿名使用者",
    "Account": "帳號",
    "Having trouble logging in?": "登入遇到問題嗎？",
    "Waiting for you to finish signing in...": "等待你完成登入…",

    // ---- 其他常見 ----
    "About": "關於",
    "Documentation": "說明文件",
    "Changelog": "更新紀錄",
    "Getting started": "開始使用",
    "Getting started progress": "開始使用進度",
    "Take a tour": "快速導覽",
    "Take Tour": "開始導覽",
    "Learn the Essentials": "學會基礎",
    "How it works": "運作方式",
    "How to use": "如何使用",
    "How to use?": "如何使用？",
    "Reference": "參考",
    "Reference & Concepts": "參考與概念",
    "Resources": "資源",
    "Tutorials": "教學",
    "Capabilities": "功能",
    "Experimental": "實驗性",
    "Nightly builds": "每夜建置版",
    "Zoom in": "放大",
    "Zoom out": "縮小",
    "Fit view": "符合檢視",
    "Fullscreen": "全螢幕",
    "Maximize": "最大化",
    "Minimize": "最小化",
    "Table": "表格",
    "Raw": "原始",
    "Pretty": "美化",
    "Preview": "預覽",
    "Markdown Preview": "Markdown 預覽",
    "Binary": "二進位",
    "Text": "文字",
    "Code": "程式碼",
    "No color": "無顏色",
    "Highlight": "標示",
    "Column preferences": "欄位偏好設定",
    "Jump to top": "跳到最上方",
    "Jump to row": "跳到指定列",
    "Auto scroll": "自動捲動",
    "Welcome to Caido": "歡迎使用 Caido",
    "You're all set": "都設定好了",
    "You've finished the Caido basics. Happy hacking.": "你已完成 Caido 基礎。祝你 hacking 愉快。",

    // ---- 顏色名稱（主題選色用）----
    "Blue": "藍色",
    "Green": "綠色",
    "Red": "紅色",
    "Yellow": "黃色",
    "Orange": "橙色",
    "Purple": "紫色",
    "Pink": "粉紅色",
    "Cyan": "青色",
    "Gray": "灰色",

    // ---- 搜尋框 placeholder ----
    "Search...": "搜尋…",
    "Search settings": "搜尋設定",
    "Search commands": "搜尋指令",
    "Search projects": "搜尋專案",
    "Search models...": "搜尋模型…",
    "Search shortcuts...": "搜尋快捷鍵…",
    "Type a command or search...": "輸入指令或搜尋…",
    "Enter an HTTPQL query...": "輸入 HTTPQL 查詢…",
    "Enter a StreamQL query...": "輸入 StreamQL 查詢…",

    // ---- 側邊欄分組 / 底部列 ----
    "Testing": "測試",
    "Logging": "紀錄",
    "Commands": "指令",
    "Customize": "自訂",
    "Collapse sidebar": "收合側邊欄",
    "Expand sidebar": "展開側邊欄",
    "Collapse getting started checklist": "收合開始使用清單",
    "Expand getting started checklist": "展開開始使用清單",

    // ---- 開始使用 / Onboarding 面板 ----
    "Install a plugin": "安裝外掛",
    "Install a community plugin": "安裝社群外掛",
    "Install multiple plugins": "安裝多個外掛",
    "Send a request to Replay": "送一筆請求到 Replay",
    "Send a request to Automate": "送一筆請求到 Automate",
    "Visit Settings": "前往設定",
    "Go to Projects": "前往專案",
    "Go to Settings": "前往設定",
    "Go to Replay": "前往 Replay",
    "Go to Intercept": "前往攔截",
    "Go to Search": "前往搜尋",
    "Go to Scope": "前往範圍",
    "Learn About Projects": "了解專案",
    "Learn About Intercept": "了解攔截",
    "Learn About Plugins": "了解外掛",
    "Learn About Scopes": "了解範圍",
    "Turn off onboarding": "關閉新手導覽",
    "Turn off all onboarding": "關閉所有新手導覽",
    "Take a quick tour to learn how this page works.": "快速導覽,了解這個頁面怎麼運作。",
    "Extend Caido with plugins from the store.": "從商店安裝外掛來擴充 Caido。",
    "Create or select a project to organize your work and keep traffic scoped.": "建立或選擇專案來整理工作並限定流量範圍。",
    "Pick a challenge and start your private instance.": "挑一個挑戰,啟動你的私人實例。",
    "Put Theory into Practice": "把理論付諸實作",
    "You do not have any projects.": "你還沒有任何專案。",
    "Create one to get started.": "建立一個以開始使用。",

    // ---- 專案列表 / 狀態標記 ----
    "Selected": "已選取",
    "Temporary": "暫時",
    "Make permanent": "設為永久",
    "Mark as temporary": "標記為暫時",
    "Read-Only": "唯讀",
    "Global (Read-only)": "全域(唯讀)"
  };

  // 要避開的區域：編輯器、封包檢視、程式碼、輸入框等（這些內含「資料」而非 UI 文字）
  const SKIP_SELECTOR = [
    ".cm-editor", ".cm-content", ".cm-line", ".cm-scroller",
    ".c-editor-http-request", ".c-editor-http-response",
    "[class*='c-editor']",
    "code", "pre", "textarea", "input", "script", "style", "svg", "noscript",
    "[contenteditable='true']", "[contenteditable='']"
  ].join(",");

  // 屬性翻譯(placeholder/title/aria-label)只需避開編輯器類容器，
  // 一般 input 的 placeholder 屬 UI 提示，應照常翻譯。
  const ATTR_SKIP_SELECTOR = [
    ".cm-editor", ".cm-content", ".cm-line", ".cm-scroller",
    ".c-editor-http-request", ".c-editor-http-response", "[class*='c-editor']",
    "code", "pre", "script", "style",
    "[contenteditable='true']", "[contenteditable='']"
  ].join(",");

  const ATTRS = ["placeholder", "title", "aria-label"];

  function inZone(el, selector) {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (n.matches && n.matches(selector)) return true;
    }
    return false;
  }
  function inSkipZone(el) { return inZone(el, SKIP_SELECTOR); }
  function inAttrSkipZone(el) { return inZone(el, ATTR_SKIP_SELECTOR); }

  function translateTextNode(node) {
    const raw = node.nodeValue;
    if (!raw) return;
    const key = raw.trim();
    if (!key) return;
    const val = DICT[key];
    if (val === undefined || val === key) return;
    if (inSkipZone(node.parentElement)) return;
    // 保留原本的前後空白
    node.nodeValue = raw.replace(key, val);
  }

  function translateAttrs(el) {
    if (inAttrSkipZone(el)) return;
    for (const attr of ATTRS) {
      if (!el.hasAttribute || !el.hasAttribute(attr)) continue;
      const raw = el.getAttribute(attr);
      const key = raw && raw.trim();
      const val = key && DICT[key];
      if (val !== undefined && val !== key) el.setAttribute(attr, raw.replace(key, val));
    }
  }

  function processTree(root) {
    if (!root) return;
    // 文字節點
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const texts = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) texts.push(n);
    texts.forEach(translateTextNode);

    // 屬性
    if (root.nodeType === Node.ELEMENT_NODE) translateAttrs(root);
    const els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[title],[aria-label]") : [];
    els.forEach(translateAttrs);
  }

  function boot() { processTree(document.body); }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  // 監看動態渲染，批次處理避免卡頓
  const pending = new Set();
  let scheduled = false;
  function flush() {
    scheduled = false;
    const items = [...pending];
    pending.clear();
    for (const n of items) {
      if (n.nodeType === Node.TEXT_NODE) translateTextNode(n);
      else if (n.nodeType === Node.ELEMENT_NODE) processTree(n);
    }
  }
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "characterData") {
        pending.add(m.target);
      } else {
        m.addedNodes && m.addedNodes.forEach((n) => pending.add(n));
      }
    }
    if (!scheduled && pending.size) {
      scheduled = true;
      (window.requestAnimationFrame || window.setTimeout)(flush, 16);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
})();
