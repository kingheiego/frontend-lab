// Read-only REA adapter. Never execute the analysed module or a URL supplied by a card.
import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {readFile,realpath} from "node:fs/promises";
import {createHash} from "node:crypto";
import {basename,dirname,extname} from "node:path";
import {pathToFileURL} from "node:url";

export async function inspectTrace(file, evidence) {
  const source=await realpath(file);
  if (![".js",".mjs",".cjs"].includes(extname(source)) || basename(source).startsWith("-"))
    throw Error("Select a local JavaScript source in an isolated directory");
  const sha256=createHash("sha256").update(await readFile(source)).digest("hex");
  const raw=evidence ? await readFile(evidence,"utf8") :
    (await promisify(execFile)("rea",["analyze-javascript-application",dirname(source),
      "--source-path",basename(source),"--format","json","--full-output"],
      {timeout:60000,maxBuffer:32*1024*1024})).stdout;
  const {ok,data}=JSON.parse(raw);
  const graph=data?.normalized_result?.semantic_graph;
  if (!ok || data?.provider?.id!=="rea-javascript-application" ||
      !data.evidence_id || !Array.isArray(graph?.nodes)) throw Error("Missing REA evidence");
  const nodes=graph.nodes.filter(n=>n.identity?.artifact_sha256===sha256 &&
    n.identity.module_path===basename(source));
  if (!nodes.length) throw Error("Source does not match REA input");
  const functions=nodes.filter(n=>n.kind==="function" && n.label).map(n=>({
    name:n.label,start:n.identity.source_range?.start?.line,end:n.identity.source_range?.end?.line
  })).sort((a,b)=>a.start-b.start);
  return {status:"static_only",provider:data.provider.id,evidence_id:data.evidence_id,
    source:basename(source),sha256,functions,
    next:"Read the ranges, trace input → state → renderer, replay separately and compare with the original timestamps."};
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [file,evidence]=process.argv.slice(2);
  if (!file) {console.error("node scripts/trace.mjs file.js [rea-evidence.json]");process.exitCode=1;}
  else inspectTrace(file,evidence).then(r=>console.log(JSON.stringify(r,null,2))).catch(err=>{
    console.error("REA unavailable or input unverified. Do not claim reconstruction.",err.code??"INVALID_EVIDENCE");
    process.exitCode=1;
  });
}
