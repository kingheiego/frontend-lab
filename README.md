# Frontend Lab

Turn a UI brief into two or three different interaction designs, backed by live references and testable implementation details.

**One-line install prompt for an agent with skill installation support:**

> Install Frontend Lab from this repository, connect its MCP, then find interactive water examples and show their sources.

Clone this repository into a directory named `frontend-lab` inside the host's skills directory, or use the ZIP on the website once published. The public repo is the skill root. Review the files before enabling. No private study service or global configuration is included.

[Browse the reference library](https://spark-957f.tail4f2798.ts.net/reference-viewer/) · [Live MCP](https://spark-957f.tail4f2798.ts.net/mcp)

Extract `frontend-lab/` into your agent's skill folder and reload it. Hosts that support the dependency in `agents/openai.yaml` may ask you to approve the connection. Otherwise add the MCP URL as a Streamable HTTP server, or run the bundled read-only helper directly with Node 22+. No account, packages or saved settings are needed for the helper.

```sh
node scripts/research.mjs "有甚麼 Three.js 效果" '"interactive|互動" "water|水面|焦散"'
```

Expect an index fingerprint, source records and exploratory leads. Each double-quoted group is required; separate synonyms with `|`. To prefer less-used ties add `--recent=ID1,ID2`. This list stays local. The helper only sends your search terms and the selected public record IDs; use non-confidential terms. Connection errors and stale indexes are not empty results. Third-party code and assets retain their own rights; this package contains neither the catalogue nor third-party assets.

For video references use the [REA workflow](references/rea.md). REA is a separate prerequisite for implementation tracing, not for library searches. The adapter supports an installed `rea` executable or an exported JavaScript analysis envelope (tested with REA 6.5.0). It never executes the target module.
