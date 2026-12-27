# Frontend Lab — UI design library, agent skill & live MCP search

[Open the library](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=en) · [繁體中文圖解](#繁體中文) · [Install the skill](#install-the-skill) · [Contact](mailto:frontendlab@byalteregolab.com)

**Browse without installing anything.** Frontend Lab helps designers and developers find real examples of UI components, motion and Three.js effects. Pick a category or describe an interaction, then open a card to check the original source. The website is public; this repository contains the optional agent skill and a read-only client, not a copy of the database.

## Find a reference

**1. Choose a category.** Select **Show all** to expand the category list into rows. Select **3D & WebGL** for spatial scenes, **Scroll Effects** for scroll-driven motion, or **Cards & Galleries** for layouts. **Collapse** keeps the active category. On a phone, use the top-left menu for search and navigation.

![Expanded category rows and the sidebar both highlight 3D and WebGL](docs/categories-en.jpg)

[Try 3D & WebGL](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=en&category=threejs_3d)

**2. Narrow the results.** Choose **Filters → Card content → Hide text cards** for visual examples. Choose **Text only** for reading, or **All cards** for both. Refine by **Surface**, **Technology** or **License / reuse**. Use **Reset filters** if too few results remain. The counts change as references are added.

![The Filters menu shows Hide text cards, platform, technology, licence and autoplay controls](docs/filters-en.jpg)

[Try visual examples](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=en&category=threejs_3d&cover_type=media) · [Try text only](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=en&cover_type=text)

**3. Check the source.** Return to **All sources** and clear filters. Search for `2136452638153589164` and open the design systems card. **Original source** opens the post; **Related links** lists the six design systems. If an embedded video is unavailable, open the original post. Always check the source licence before reuse.

![The card’s Original source button and six related design system links](docs/source-en.jpg)

[Open the example card](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=en&record=KR-SOCIAL_INTAKE-SOC3-1282)

## Install the skill

Turn an everyday request into an interactive page, a small design tool or a gallery. Compare two or three approaches, inspect source links, and test the interaction. The skill queries a changing library of UI, motion and Three.js references. It does not train a model or bundle the library.

Try `node scripts/research.mjs "2136452638153589164" "adaptive layout"`. Look for the exact post, its source links and a consistent index. Video events, when available, describe sampled frames, not the author's code. Never submit private links or signed media URLs.

**One-line install prompt for an agent with skill installation support:**

> Install Frontend Lab from https://github.com/kingheiego/frontend-lab as a reusable skill, connect the public read-only MCP and find interactive water examples with source links.

![GitHub repository link and one-click copy control for the clone command](docs/start-en.jpg)

1. In your agent’s skills directory, run this command. Review the files, reload the host and check for `frontend-lab` in its skill list. Cloning alone does not grant the agent permission to use an MCP server.

   ```sh
   git clone https://github.com/kingheiego/frontend-lab.git
   ```

2. Check for a live source link and record ID, not just “installed”. Try: *Make a little tool for choosing sunset colours.* If nothing is retrieved, say *Use Frontend Lab to build it and show the source IDs.* A host may not automatically select an installed skill.
3. Open a card in the library for the description, original post and related links. Compare the working behaviour, not just the thumbnail. Uninstall via your host’s skill manager; remove the MCP connection separately if you added it for this purpose.

[Browse the reference library](https://frontend-lab.egow.workers.dev/reference-viewer/) · [Streamable HTTP MCP endpoint](https://frontend-lab.egow.workers.dev/mcp) (POST only, not a browser page)

Hosts that support the dependency in `agents/openai.yaml` may ask you to approve the connection. Otherwise add the MCP URL as a Streamable HTTP server, or run the bundled read-only helper directly with Node 22+. No account, packages or saved settings are needed for the helper.

```sh
node scripts/research.mjs "有甚麼 Three.js 效果" '"interactive|互動" "water|水面|焦散"'
```

Expect an index fingerprint, source records and exploratory leads. Each double-quoted group is required; separate synonyms with `|`. To prefer less-used ties add `--recent=ID1,ID2`. This list stays local. The helper only sends your search terms and the selected public record IDs; use non-confidential terms. Connection errors and stale indexes are not empty results. Third-party code and assets retain their own rights; this package contains neither the catalogue nor third-party assets.

For video references use the [REA workflow](references/rea.md). REA is a separate prerequisite for implementation tracing, not for library searches. The adapter supports an installed `rea` executable or an exported JavaScript analysis envelope (tested with REA 6.5.0). It never executes the target module.

## 繁體中文

[打開前端資源庫](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=zh-Hant) · [安裝技能](#安裝技能) · [聯絡我們](mailto:frontendlab@byalteregolab.com)

**瀏覽網站不用安裝。** 設計師和開發者可以按分類尋找介面元件、網頁動效和 Three.js 案例，打開卡片核對原始出處。這個公開倉庫提供選用的 AI 技能和唯讀查詢程式，不包含整個資料庫。

### 尋找參考案例

**1. 選擇分類。** 按「展開」讓所有分類向下分行顯示。想做立體場景，選「3D 與 WebGL」；想看捲動時的畫面變化，選「滾動動效」；想比較相簿排版，選「卡片與畫廊」。按「收合」會保留所選分類。手機可從左上角選單搜尋及切換分類。

![分類向下展開，側欄和分類列同時標示已選的「3D 與 WebGL」](docs/categories-zh-Hant.jpg)

[試看 3D 與 WebGL](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=zh-Hant&category=threejs_3d)

**2. 縮窄範圍。** 按「篩選 → 卡片內容 → 隱藏文字卡」看圖片和影片；閱讀文章可選「只看文字卡」，兩者都要就選「全部卡片」。亦可按「平台」、「技術」或「授權／重用」篩選。結果太少時按「重設篩選」。圖中數字會隨收錄更新。

![篩選選單已選「隱藏文字卡」，下方可按平台、技術和授權篩選，亦可開關影片預覽](docs/filters-zh-Hant.jpg)

[試看有媒體的案例](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=zh-Hant&category=threejs_3d&cover_type=media) · [只看文字卡](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=zh-Hant&cover_type=text)

**3. 查看出處。** 切回「全部來源」並清除篩選，搜尋 `2136452638153589164`，打開設計系統示範卡。按「前往原始來源」看原帖；「相關連結」列出六套設計系統。如果內嵌影片無法播放，可直接查看原帖。重用前請核對原始授權。

![卡片詳情內的原始來源按鈕及六套設計系統的相關連結](docs/source-zh-Hant.jpg)

[直接打開示範卡](https://frontend-lab.egow.workers.dev/reference-viewer/?ui_lang=zh-Hant&record=KR-SOCIAL_INTAKE-SOC3-1282)

### 安裝技能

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

**連接及測試。** 在支援 Streamable HTTP 的工具內加入 `https://frontend-lab.egow.workers.dev/mcp`。這是供程式使用的 POST 端點，不是網頁。亦可在技能目錄執行：

```sh
node scripts/research.mjs "2136452638153589164" "adaptive layout"
```

比對 `index`、`leads` 內的卡號及原始連結。影片分段只屬抽幀觀察，不代表已核實作者原碼。請勿輸入私人連結或有簽名的媒體網址。`--recent=ID1,ID2` 可降低近期結果優先次序，這份清單只留在本機。

## Reproducible check / 實測記錄

2026-12-27 · Node 22+ · The post ID above resolves to `KR-SOCIAL_INTAKE-SOC3-1282`. Check `index`, `leads` and `exploration_only` separately. A network error or stale index is not a zero-match result. Wait before retrying HTTP 429. The public endpoint is read-only; your AI host may charge for its own usage.

同日以 Node 22 或以上版本測試，上述貼文編號對應 `KR-SOCIAL_INTAKE-SOC3-1282`。`exploration_only` 是探索線索，不是推薦。連線出錯或索引過期不代表沒有結果；遇到 HTTP 429 請稍後再試。公開查詢是唯讀的，所用 AI 平台可能另行收費。

[Report a problem / 回報問題](https://github.com/kingheiego/frontend-lab/issues) · [Changes / 版本記錄](https://github.com/kingheiego/frontend-lab/commits/main/) · [Security reports by email only / 安全問題請用電郵](mailto:frontendlab@byalteregolab.com)

2026-12-26 · Public package `874caa0` · Node helper → MCP → `SOC3-511`, `SOC3-087`, `SOC3-889` for the grouped query above. Results vary. Gemini for Mac loaded the named skill on request; a fresh conversation did not automatically select it. Grok Bot used its bot-specific skill and helper; native connector approval is separate. Muse reported a custom skill installation and helper lookup; a private interactive Space was tested. These are dated observations, not compatibility guarantees.

同日實測：Gemini 可點名使用，但新對話未必自動選用；Grok Bot 可在指定 Bot 使用技能及查詢程式，原生連接器需另行批准；Muse 回報已安裝自訂技能並查詢，另實測了私人互動 Space。以上為指定版本測試，不代表每個平台皆可一鍵安裝。

**Visual check / 視覺驗收** — Ask for a runnable preview first. Inspect desktop and phone, fix defects and replay the same interaction. 先交可操作的畫面，再檢查桌面與手機；修正後必須重看及重試同一操作。
