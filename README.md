# Caido 繁體中文介面 (zh-TW)

> 以 Custom JavaScript 為 [Caido](https://caido.io) 加上繁體中文介面的社群腳本。
> A community userscript that adds a Traditional Chinese (zh-TW) UI to [Caido](https://caido.io) via its Custom JavaScript setting.

> ⚠️ **非官方專案 (Unofficial).** 本專案與 Caido 官方無任何關係，也未取得其背書。Caido 本身並未提供繁體中文介面，此腳本是社群自製的介面覆蓋層。
> This is an **unofficial** project, not affiliated with or endorsed by Caido.

---

## 這是什麼

Caido 目前只內建英文介面（框架用的是 vue-i18n，但僅註冊了 `en`）。這份腳本貼進 Caido 的 **Custom JavaScript** 後，會把介面上的英文文字即時換成繁體中文。

- ✅ **只翻 UI**：選單、設定頁、按鈕、對話框、搜尋框提示字等
- ✅ **不碰封包**：已排除 CodeMirror 編輯器 (`.cm-editor`) 與請求/回應檢視區 (`.c-editor-http-request/response`)，並採「整段文字完全相符才替換」，所以 HTTP 請求/回應的原始內容、JSON key 等**不會被誤翻**
- ✅ **跟上動態畫面**：用 `MutationObserver` 監看，換頁、開彈窗都會自動翻譯
- ✅ **可隨時還原**：把 Custom JavaScript 清空即回到英文
- ✅ **技術名詞保留原文**：HTTP、Replay、Scope、Payload、HTTPQL 等刻意保留或中英並陳，方便對照官方文件

> 測試版本：Caido `v0.60.1`（Docker `caido/caido:latest`）。不同版本若有新字串沒翻到，補進腳本的 `DICT` 對照表即可。

## 安裝

1. 開啟 Caido → **Settings → Developer → Custom JavaScript**
2. 把 [`caido-zh-TW.user.js`](./caido-zh-TW.user.js) 的內容整段貼進程式碼框
   （若框內已有你自己的 JS，貼在最後面接著即可，兩者可並存）
3. 按 **Save**，然後重新整理頁面 (`Cmd/Ctrl + R`)

## 解除安裝

把剛才貼進 Custom JavaScript 的這段清空，存檔後重新整理即可。

## 運作原理

腳本維護一份 `英文 → 繁體中文` 對照表 (`DICT`)，走訪頁面的文字節點，只在「去頭尾空白後與某個鍵完全相等」時才替換，因此不會動到夾在句子中的資料，也不會把封包內容翻掉。另外主動避開編輯器與封包檢視區域，詳見腳本開頭註解與 `SKIP_SELECTOR`。

## 貢獻

歡迎補充翻譯或修正措辭：直接編輯 `caido-zh-TW.user.js` 裡的 `DICT` 物件，一個鍵對一個值即可。Caido 升版後若出現漏翻，也是補 `DICT`。

## 授權

[MIT](./LICENSE)

> 本腳本不包含任何 Caido 原始碼，僅為客戶端介面覆蓋層。"Caido" 為其各自所有者的商標。
> This script contains no Caido source code; it is a client-side UI overlay. "Caido" is a trademark of its respective owner.
