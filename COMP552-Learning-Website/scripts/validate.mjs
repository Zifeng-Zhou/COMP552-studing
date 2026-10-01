import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
export const labTypes=['expectation','regret','bandit','softmax','discount','bellman','iteration'];
export async function validate(root){
 const files=(await readdir(path.join(root,'content/chapters'))).filter(f=>f.endsWith('.json'));
 const sources=JSON.parse(await readFile(path.join(root,'content/sources.json'),'utf8'));
 const sourceMap=new Map(sources.map(s=>[s.filename,s.pages]));
 const ids=new Set();
 for(const file of files){
  let c;try{c=JSON.parse(await readFile(path.join(root,'content/chapters',file),'utf8'))}catch(e){throw Error(`${file}: invalid JSON: ${e.message}`)}
  const must=(ok,field)=>{if(!ok)throw Error(`${file}: invalid or missing ${field}`)};
  for(const k of ['id','title','englishTitle','group','summary','takeaway','source'])must(typeof c[k]==='string'&&c[k].trim(),k);
  must(/^[a-zA-Z0-9-]+$/.test(c.id),'id (letters, digits, hyphens)');must(!ids.has(c.id),'unique id');ids.add(c.id);
  must(!c.draft,'draft: remove draft flag after completing chapter');must(sourceMap.has(c.source),'source: register PDF in content/sources.json');
  must(Array.isArray(c.terms),'terms');for(const t of c.terms)for(const k of ['en','zh','meaning'])must(typeof t[k]==='string'&&t[k].trim(),`terms.${k}`);
  must(Array.isArray(c.sections)&&c.sections.length>0,'sections');const sectionIds=new Set();
  for(const s of c.sections){
   must(typeof s.id==='string'&&/^[a-zA-Z0-9-]+$/.test(s.id)&&!sectionIds.has(s.id),'section.id');sectionIds.add(s.id);
   must(typeof s.title==='string'&&s.title.trim(),'section.title');must(Array.isArray(s.paragraphs)&&s.paragraphs.length>0&&s.paragraphs.every(p=>typeof p==='string'&&p.trim()),'section.paragraphs');
   must(Array.isArray(s.pages)&&s.pages.length>0&&s.pages.every(p=>Number.isInteger(p)&&p>=1&&p<=sourceMap.get(c.source)),'section.pages');
   if(s.lab)must(labTypes.includes(s.lab),'section.lab');
   if(s.formula){must(typeof s.formula.label==='string'&&typeof s.formula.text==='string','section.formula');must(Array.isArray(s.formula.symbols)&&s.formula.symbols.every(x=>typeof x==='string'),'formula.symbols')}
   if(s.example)must(typeof s.example.title==='string'&&typeof s.example.text==='string','section.example');
   if(s.note)must(typeof s.note.title==='string'&&typeof s.note.text==='string','section.note');
   if(s.table)must(Array.isArray(s.table.headers)&&s.table.headers.every(x=>typeof x==='string')&&Array.isArray(s.table.rows)&&s.table.rows.every(r=>Array.isArray(r)&&r.length===s.table.headers.length&&r.every(x=>typeof x==='string')),'section.table');
   if(s.details)must(typeof s.details.title==='string'&&Array.isArray(s.details.paragraphs)&&s.details.paragraphs.every(x=>typeof x==='string'),'section.details');
   if(s.code)must(typeof s.code==='string','section.code');
  }
 }
 return files.length;
}
