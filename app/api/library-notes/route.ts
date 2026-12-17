import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { ink, paper, type Note } from "../../../components/books/collection";

export const dynamic = "force-dynamic";
const dir = join(process.cwd(),".library-data");
const file = join(dir,"wall.json");
async function read(): Promise<Note[]> {
  try { return JSON.parse(await readFile(file,"utf8")); }
  catch(error) {
    if ((error as NodeJS.ErrnoException).code==="ENOENT") return [];
    throw error;
  }
}
export async function GET() {
  return Response.json(await read(),{headers:{"Cache-Control":"no-store"}});
}
let pending = Promise.resolve();
const recent = new Map<string,number>();
export async function POST(req:Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json") ||
    req.headers.get("sec-fetch-site")==="cross-site" || Number(req.headers.get("content-length"))>2048)
    return new Response(null,{status:400});
  const body=await req.json().catch(()=>null);
  if (typeof body?.text!=="string" || !body.text.trim() || body.text.length>140 ||
    typeof body.name!=="string" || body.name.length>22 ||
    !Number.isInteger(body.paper) || !paper[body.paper] || !Number.isInteger(body.ink) || !ink[body.ink])
    return new Response(null,{status:400});
  const key=req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const now=Date.now();
  recent.forEach((until,id)=>{ if(until<=now) recent.delete(id); });
  if (recent.has(key)) return new Response(null,{status:429});
  recent.set(key,now+15000);
  const note:Note={text:body.text.trim(),name:body.name.trim()||"Guest",paper:body.paper,ink:body.ink};
  const save = pending.then(async()=>{
    await mkdir(dir,{recursive:true});
    const list=[note,...await read()].slice(0,60);
    await writeFile(file+".tmp",JSON.stringify(list));
    await rename(file+".tmp",file);
    return list;
  });
  pending=save.then(()=>{},()=>{});
  try { return Response.json(await save); }
  catch { return new Response(null,{status:503}); }
}
