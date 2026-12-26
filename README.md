# Frontend Lab — UI design skill & live MCP reference search

Turn an everyday request into an interactive page, a small design tool or a gallery. Compare two or three approaches, inspect source links, and test the interaction. The skill queries a changing library of UI, motion and Three.js references. It does not train a model or bundle the library.

[Browse references](https://spark-957f.tail4f2798.ts.net/reference-viewer/) · [GitHub](https://github.com/kingheiego/frontend-lab) · [繁體中文](#繁體中文) · [Contact](mailto:frontendlab@byalteregolab.com)

**One-line install prompt for an agent with skill installation support:**

> Install Frontend Lab from https://github.com/kingheiego/frontend-lab as a reusable skill, connect the public read-only MCP and find interactive water examples with source links.

![GitHub repository link and one-click copy control for the clone command](docs/start-en.jpg)

1. In your agent’s skills directory, run this command. Review the files, reload the host and check for `frontend-lab` in its skill list. Cloning alone does not grant the agent permission to use an MCP server.

   ```sh
   git clone https://github.com/kingheiego/frontend-lab.git
   ```

2. Check for a live source link and record ID, not just “installed”. Try: *Make a little tool for choosing sunset colours.* If nothing is retrieved, say *Use Frontend Lab to build it and show the source IDs.* A host may not automatically select an installed skill.
3. Open a card in the library for the description, original post and related links. Compare the working behaviour, not just the thumbnail. Uninstall via your host’s skill manager; remove the MCP connection separately if you added it for this purpose.

[Browse the reference library](https://spark-957f.tail4f2798.ts.net/reference-viewer/) · [Live MCP](https://spark-957f.tail4f2798.ts.net/mcp)

Hosts that support the dependency in `agents/openai.yaml` may ask you to approve the connection. Otherwise add the MCP URL as a Streamable HTTP server, or run the bundled read-only helper directly with Node 22+. No account, packages or saved settings are needed for the helper.

```sh
node scripts/research.mjs "有甚麼 Three.js 效果" '"interactive|互動" "water|水面|焦散"'
```

Expect an index fingerprint, source records and exploratory leads. Each double-quoted group is required; separate synonyms with `|`. To prefer less-used ties add `--recent=ID1,ID2`. This list stays local. The helper only sends your search terms and the selected public record IDs; use non-confidential terms. Connection errors and stale indexes are not empty results. Third-party code and assets retain their own rights; this package contains neither the catalogue nor third-party assets.

For video references use the [REA workflow](references/rea.md). REA is a separate prerequisite for implementation tracing, not for library searches. The adapter supports an installed `rea` executable or an exported JavaScript analysis envelope (tested with REA 6.5.0). It never executes the target module.

## 繁體中文

Frontend Lab 是一個前端設計技能，讓 AI 根據簡單要求，查閱即時更新的介面、動效和 Three.js 案例，提出兩至三個方案，再以實際操作驗證。它不會自行訓練模型。

> 請從 https://github.com/kingheiego/frontend-lab 安裝 Frontend Lab 為可重用技能，連接公開唯讀 MCP，搜尋互動水面並列出來源連結。

![按 GitHub 進入公開倉庫，或按右方圖示複製 git clone 指令](docs/start-zh-Hant.jpg)

1. 可將上面一句貼給支援安裝的 AI。手動安裝時，在 AI 的技能目錄執行以下指令，檢查內容後重新載入，在技能清單確認 `frontend-lab`。複製檔案不代表 MCP 已連線。

   ```sh
   git clone https://github.com/kingheiego/frontend-lab.git
   ```

2. 檢查 AI 是否真的回傳書籤編號及來源。在新對話試「幫我做個調日落色彩的小工具」。若沒自動觸發，加一句「用 Frontend Lab 製作，列出參考編號」。網站卡片點開才顯示說明、原帖與相關連結。
3. 如工具不會自動連線，在設定加入上方 MCP 網址（Streamable HTTP），或在技能目錄用 Node 22+ 執行上述查詢。無需安裝額外套件。只輸入公開詞彙；查詢詞與選中的公開編號會傳給服務。探索樣本並非推薦，結果會隨書籤更新。反查影片程式需另備 REA，只有影片不足以證明原始實作。
4. 移除時在技能管理器停用或移除，另行解除專用 MCP。第三方素材及程式各有授權，未核實時不能假定可商用。[聯絡我們](mailto:frontendlab@byalteregolab.com)

## Reproducible check / 實測記錄

2026-12-26 · Public package `874caa0` · Node helper → MCP → `SOC3-511`, `SOC3-087`, `SOC3-889` for the grouped query above. Results vary. Gemini for Mac loaded the named skill on request; a fresh conversation did not automatically select it. Grok Bot used its bot-specific skill and helper; native connector approval is separate. Muse reported a custom skill installation and helper lookup; a private interactive Space was tested. These are dated observations, not compatibility guarantees.

同日實測：Gemini 可點名使用，但新對話未必自動選用；Grok Bot 可在指定 Bot 使用技能及查詢程式，原生連接器需另行批准；Muse 回報已安裝自訂技能並查詢，另實測了私人互動 Space。以上為指定版本測試，不代表每個平台皆可一鍵安裝。

**Visual check / 視覺驗收** — Ask for a runnable preview first. Inspect desktop and phone, fix defects and replay the same interaction. 先交可操作的畫面，再檢查桌面與手機；修正後必須重看及重試同一操作。
