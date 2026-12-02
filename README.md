# 迪的工作流畫布 · D’s Workflow Canvas

**繁體中文** · [English](README.en.md) · [日本語](README.ja.md)

用步驟卡、判斷卡與大字標題整理流程。畫布支援拖拉連線、自訂卡片顏色、群組與搜尋。

**English** — Map a quest, a release checklist, or a decision tree on an offline canvas. Click a card to trace the steps that lead into it and the ones that follow. [Read the English guide](README.en.md)

**日本語** — ゲームのクエスト分岐や作業の手順を、カードと矢印で整理できるオフラインのキャンバスです。カードを選ぶと、そこに至る経路と、その先の流れをたどれます。[日本語の使い方](README.ja.md)

## 開始使用

[下載最新版 ZIP](https://github.com/siaodi123987/d-workflow-canvas/releases/latest/download/D-Workflow-Canvas.zip)，解壓縮後，用 Edge、Chrome 或 Firefox 開啟 `index.html`。第一次開啟時是一張空白畫布。網頁可離線使用，所有程式都在這個資料夾裡。

- 在右上方的語言選單切換繁體中文、English、日本語或 Español。介面語言會記在這個瀏覽器，卡片與連線的內容保留原文。
- 在空白處按右鍵新增卡片。按住右鍵拖曳或按住空白鍵搭配左鍵，可以平移畫布。滾輪可縮放。
- 卡片上下左右的圓點都能拉出或接收箭頭，起拖的卡片是起點。拖到畫布空白處，可選擇新增步驟、判斷或大卡，命名後會一起建立連線。判斷卡的具名條件仍有各自的連線點。點選連線後，可以改接終點或切斷連線。
- 點選有連線的卡片，它的上游與下游會維持原亮度。其他卡片（包括同一上游分出的旁支）會變暗 30%。點空白處或沒有連線的卡片，即恢復原亮度。
- 選取多張卡片，連按「選取區排列」可在上緣對齊、垂直置中、底部對齊之間循環。換一組選取時，從上緣對齊開始。
- 選取一張卡片後按 Ctrl+C，再按 Ctrl+V，會在原卡旁貼上相同內容的獨立卡片，不帶連線。
- 雙擊標題或說明可直接編輯。卡片的右鍵選單可以切換顏色。框選多張卡片後按 Delete，確認一次即可刪除選取的卡片及其連線。按 Ctrl+Z 可一次復原。
- 內容會自動儲存在目前的瀏覽器。換電腦、搬動資料夾或清除瀏覽器資料前，請先按「匯出 JSON」。在另一台電腦開啟畫布，按「匯入」即可接著編輯。若瀏覽器阻擋本機檔案儲存，也可以用 JSON 存檔。

## 放進自己的網站

把 `index.html`、`style.css`、`canvas.js`、`app.js` 及 `LICENSE` 放到自己的網站，例如 `/workflow/`，再從導覽列連到 `/workflow/index.html`。如要嵌入現有頁面，可使用以下範例。

```html
<iframe src="/workflow/index.html" title="迪的工作流畫布"
        style="display:block;width:100%;height:85vh;border:0"></iframe>
```

每個瀏覽器會依網站和畫布頁面路徑分開存檔。若要讓自己的帳號跨裝置同步，可在 `app.js` 更換讀取與儲存方式，接到自己的後端。

## 原始碼與授權

`canvas.js` 處理畫布操作及自動排列，`app.js` 處理存檔、匯入與匯出。直接編輯檔案、重新整理即可看到修改，不需要建置工具。此專案採用 [MIT 授權](LICENSE)。
