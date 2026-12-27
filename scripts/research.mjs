// Stateless Streamable HTTP client for the public Lab. No ambient credentials,
// config writes, telemetry, automatic submissions or third-party URL fetching.
import {pathToFileURL} from "node:url";
import {realpathSync} from "node:fs";
const origin = "https://frontend-lab.egow.workers.dev";
const byId = rows => [...new Set(rows.map(row => row.record_id))];
const same = (a,b) => Array.isArray(a) && Array.isArray(b) &&
  JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const fold=s=>String(s??"").normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
const post=s=>/^(?:https?:\/\/(?:(?:www|mobile)\.)?(?:twitter|x)\.com\/(?:\w+|i\/web)\/status\/)?(\d{10,22})\/?$/i.exec(s)?.[1];
const ig=s=>/^https?:\/\/(?:www\.)?instagram\.com\/(?:p|reel)\/([\w-]+)\/?$/.exec(s)?.[1];
function publicQuery(value){
  const s=value.trim();
  if(!/https?:\/\//i.test(s))return s;
  const clean=s.split(/[?#]/,1)[0];
  if(post(clean)||ig(clean))return clean;
  throw Error("Use a public title, post ID or canonical social post, not a media or private URL");
}
function destination(raw){
  try {
    const u=new URL(raw);
    return u.protocol==="https:" && !u.username && !u.password && !u.port &&
      /^[a-z0-9.-]+\.[a-z]{2,63}$/i.test(u.hostname) &&
      !/(^|\.)(localhost|local|internal|ts\.net|fbcdn\.net|cdninstagram\.com)$/i.test(u.hostname) &&
      ![...u.searchParams.keys()].some(k=>/token|signature|^sig$|api[-_]?key|password|credential/i.test(k));
  } catch{return false}
}

export async function research(terms, {request = fetch, recent = []} = {}) {
  terms=terms.map(publicQuery);
  if (!terms.length || terms.length > 4 || terms.some(q => !q.trim() || q.length > 200))
    throw Error('Use 1–4 short, public search terms: node scripts/research.mjs "Three.js" "interactive water"');
  let seq = 0;
  async function read(path, body) {
    const response = await request(origin + path, {
      redirect: "error", signal: AbortSignal.timeout(18000),
      headers: {"cache-control":"no-cache", accept:"application/json, text/event-stream",
        ...(body && {"content-type":"application/json"})},
      ...(body && {method:"POST", body:JSON.stringify(body)})
    });
    if (!response.ok) throw Error(`Lab ${path}: HTTP ${response.status}`);
    const raw = await response.text();
    if (!raw && body?.method === "notifications/initialized") return;
    if (raw.trimStart().startsWith("{")) return JSON.parse(raw);
    for (const event of raw.split(/\r?\n\r?\n/)) {
      const data = event.split(/\r?\n/).filter(x=>x.startsWith("data:")).map(x=>x.slice(5)).join("\n");
      if (data) { const msg=JSON.parse(data); if (msg.id === body?.id) return msg; }
    }
    throw Error("Unexpected Lab response");
  }
  async function rpc(method,params) {
    const id = ++seq;
    const msg = await read("/mcp",{jsonrpc:"2.0",id,method,params});
    if (msg.id !== id || msg.error || msg.result?.isError || !msg.result) throw Error(`Lab ${params.name ?? method} failed`);
    return msg.result;
  }
  const call = async (name,args) => {
    const result = await rpc("tools/call",{name,arguments:args});
    if (!result.structuredContent) throw Error(`No structured data: ${name}`);
    return result.structuredContent;
  };
  await rpc("initialize",{protocolVersion:"2025-06-18",capabilities:{},clientInfo:{name:"frontend-lab",version:"1.0.0"}});
  await read("/mcp",{jsonrpc:"2.0",method:"notifications/initialized"});
  const options = () => read("/api/v1/library/options");
  for (let attempt=0; attempt<3; attempt++) {
    const [status, before] = await Promise.all([
      call("frontend_library_status",{force:true}),options()
    ]);
    const picks={...before,updated_at:before.featured_updated_at};
    if (!status.full_text_fresh || !status.index_sha256) throw Error("Library freshness not established");
    const consistent = o => o.index_sha256 === status.index_sha256 && o.featured_updated_at === picks.updated_at &&
      same(o.featured_ids,picks.featured_ids) && same(o.recommended_ids,picks.recommended_ids);
    if (!consistent(before)) continue;
    const searches = [], matched=new Map();
    for (const query of terms) {
      // Quoted concept groups are required, even on older servers that rank partial matches.
      const requires = [...query.matchAll(/"([^"]+)"/g)].map(m=>m[1].split("|").map(t=>t.trim()));
      const s=await call("frontend_reference_search",{query,limit:3,...(requires.length && {requires})});
      const x=post(query), code=ig(query), author=/^@?(\w{1,15})$/.exec(query)?.[1];
      const specific=x || code || query.startsWith("@") || (author && /[\d_]/.test(author)) ||
        (!s.results.length && query.length>=12 && !query.startsWith("clip-study:"));
      if(!requires.length && specific && s.index_sha256===status.index_sha256){
        const q=x || code || author || query;
        const page=await read(`/api/v1/library?q=${encodeURIComponent(q)}&per_page=12&page=1`);
        if(page.index_sha256!==status.index_sha256){searches.push({...s,index_sha256:null});break}
        const exact=page.items.filter(r=>{
          const url=r.source?.canonical_url;
          return x ? post(url)===x : code ? ig(url)===code :
            (author && fold(/^https:\/\/(?:x|twitter)\.com\/(\w+)\/status\/\d+/.exec(url)?.[1])===fold(author)) ||
            [r.title,r.title_en,r.title_ja,r.title_ko].some(t=>fold(t)===fold(query));
        });
        if(exact.length || x || code || query.startsWith("@"))s.results=exact.slice(0,3).map((r,i)=>{
          matched.set(r.record_id,r.source);
          return {record_id:r.record_id,source:r.source,rank:i+1,tier:0};
        });
      }
      if(query.startsWith("clip-study:")){
        const verified=[];
        for(const r of s.results.slice(0,3)){
          const d=await call("frontend_reference_detail",{record_id:r.record_id});
          if(d.index_sha256!==s.index_sha256 || d.record?.record_id!==r.record_id){s.index_sha256=null;break}
          if(d.record.motion_study?.clips.some(c=>c.events.some(e=>e.tags.includes(query.slice(11)))))verified.push(r);
        }
        s.results=verified;
      }
      searches.push(s);
    }
    if (!searches.every(s=>s.index_sha256 === status.index_sha256)) continue;
    const pool = searches.flatMap(s=>s.results);
    const rank = r => [r.tier ?? 3,Number(!r.component && !r.research_evidence),
      Number(recent.includes(r.record_id)),r.rank];
    pool.sort((a,b)=>rank(a).map((n,i)=>n-rank(b)[i]).find(Boolean) || 0);
    const selected=[], seen=new Set();
    for (const row of pool) {
      const url=row.source?.canonical_url ?? row.record_id;
      const family=row.idea_family ?? row.record_id;
      if (seen.has(url) || seen.has(family) || selected.includes(row.record_id)) continue;
      seen.add(url); seen.add(family); selected.push(row.record_id);
      if (selected.length===3) break;
    }
    const detail=[];
    for (const record_id of selected) {
      const d=await call("frontend_reference_detail",{record_id});
      const source=matched.get(record_id);
      if(source){
        if(!source.canonical_url || source.canonical_url!==d.record?.source?.canonical_url)throw Error("Source identity changed");
        const links=d.record.source.source_links??=[];
        for(const url of (source.resource_urls??[]).slice(0,8)){
          if(destination(url)&&!links.some(l=>l.url===url))links.push({role:"RELATED",url});
        }
      }
      detail.push(d);
    }
    if (!detail.every((d,i)=>d.index_sha256===status.index_sha256 && d.record?.record_id===selected[i]) ||
        !consistent(await options())) continue;
    const samples=searches.flatMap(s=>s.exploration?.sample ?? []);
    return {index:status.index_sha256, checked:status.checked_at_utc, curation:picks.updated_at,
      queries:searches.map(s=>({query:s.query,matched:byId(s.results)})),
      leads:detail.map(d=>d.record), exploration_only:[...new Map(samples.map(s=>[s.record_id,s])).values()],
      note:"Inspect originals. No match is not proof of absence. Exploration is not a recommendation."};
  }
  throw Error("Library changed during lookup; no mixed-version results returned");
}
if (process.argv[1] && process.argv[1]!=="-" && import.meta.url===pathToFileURL(realpathSync(process.argv[1])).href) {
  const args=process.argv.slice(2);
  research(args.filter(a=>!a.startsWith("--recent=")),{
    recent:args.filter(a=>a.startsWith("--recent=")).flatMap(a=>a.slice(9).split(","))
  }).then(data=>console.log(JSON.stringify(data,null,2))).catch(e=>{console.error(e.message);process.exitCode=1;});
}
