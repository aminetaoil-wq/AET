const fs=require("fs"),path=require("path");const root=process.argv[2];
const walk=d=>fs.readdirSync(path.join(root,d),{withFileTypes:true}).filter(e=>e.isDirectory()&&!/^(\.|node_modules|assets|src|tools|content|docs)/.test(e.name)).flatMap(e=>{const s=d?d+"/"+e.name:e.name;return (fs.existsSync(path.join(root,s,"index.html"))?[s+"/index.html"]:[]).concat(walk(s))});
const pages=["index.html","404.html",...walk("")];
const ids={},html={};for(const p of pages){html[p]=fs.readFileSync(path.join(root,p),"utf8");ids[p]=new Set([...html[p].matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))}
let bad=0,n=0;
for(const p of pages){const h=html[p];
 const h1=(h.match(/<h1/g)||[]).length,canon=(h.match(/rel="canonical" href="([^"]+)"/)||[])[1],robots=(h.match(/name="robots" content="([^"]+)"/)||[])[1];
 const title=(h.match(/<title>(.*?)<\/title>/)||[])[1],desc=(h.match(/name="description" content="([^"]*)"/)||[])[1]||"";
 const heads=[...h.matchAll(/<h([1-6])/g)].map(m=>m[1]).join("");
 console.log(p.padEnd(36),"h1:",h1,"| koppen:",heads,"| title",title.length,"| desc",desc.length,"|",robots,"| ld+json:",/ld\+json/.test(h),"|",canon);
 const zicht=h.replace(/<script[\s\S]*?<\/script>/g," ").replace(/<[^>]+>/g," ");const rest=zicht.match(/\$\{[^}]*\}?|\{\{|\bundefined\b|\[object |\bNaN\b/g);if(rest){bad+=rest.length;console.log("  PLACEHOLDER",p,[...new Set(rest)].join(" "))}
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){const u=m[1];if(/^(mailto:|tel:|https?:|#$)/.test(u))continue;n++;
  let [f,a]=u.split("#");f=f.split("?")[0];let tp=p;
  if(f){if(!f.startsWith("/")){console.log("  RELATIEF",p,u);}tp=f.replace(/^\//,"");if(tp===""||tp.endsWith("/"))tp+="index.html";
   if(!fs.existsSync(path.join(root,tp))){bad++;console.log("  KAPOT",p,u);continue}}
  if(a&&ids[tp]&&!ids[tp].has(a)){bad++;console.log("  ANKER ONTBREEKT",p,u)}}}
// RONDE3 3a/3b: srcset-bestanden, kwalificatieformulering, merkenblok, licenties
for(const p of pages){const h=html[p],zicht=h.replace(/<script[\s\S]*?<\/script>/g," ").replace(/<[^>]+>/g," ");
 for(const m of h.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/g))for(const part of m[1].split(",")){const u=part.trim().split(/\s+/)[0];n++;if(!fs.existsSync(path.join(root,u.replace(/^\//,"")))){bad++;console.log("  KAPOT (srcset)",p,u)}}
 if(/gecertificeerd/i.test(zicht)){bad++;console.log("  VERBODEN WOORD 'gecertificeerd'",p)}
 // FIX.md: het bedrijf is niet zelf VP; geen opleiders of jaartallen op de site
 for(const w of [/wij zijn NEN 3140/i,/is NEN 3140 Vakbekwaam/i,/ROVC/,/opleiding behaald/i])if(w.test(zicht)){bad++;console.log("  VERBODEN FORMULERING",w,p)}
 const mb=(h.match(/<section class="merken"[\s\S]*?<\/section>/)||[""])[0].replace(/<[^>]+>/g," ");
 if(/partner|erkend|officieel|dealer|geautoriseerd|in samenwerking met|aanbevolen door/i.test(mb)){bad++;console.log("  MERKENBLOK suggereert relatie",p)}}
// Talen: html lang, hreflang-paren wederzijds, taalknop naar het tegenstuk, geen Nederlandse resten op Engelse pagina's.
// Nederlandse woorden die in het Engels niet voorkomen ("met" en "van" ontbreken bewust: dat zijn ook Engelse woorden).
const NL_IN_EN=/\b(de|het|een|voor|wij|uw|niet|zijn|wordt|naar|ook|bij|aanvraag|offerte|afspraak|lezen|terug|bellen|groepen|laadpaal|thuisbatterij)\b/i;
for(const p of pages){const h=html[p],lang=(h.match(/<html lang="(\w+)"/)||[])[1],url="/"+p.replace(/index\.html$/,"");
 if(/http-equiv="refresh"/.test(h))continue;
 if(lang!==(p.startsWith("en/")?"en":"nl")){bad++;console.log("  HTML LANG",p,lang)}
 const alts={};for(const m of h.matchAll(/hreflang="([\w-]+)" href="https:\/\/[^/]+([^"]*)"/g))alts[m[1]]=m[2];
 const knop=(h.match(/<a class="lang" href="([^"]+)"/)||[])[1];
 if(!knop){bad++;console.log("  GEEN TAALKNOP",p);continue}
 const doel=knop.replace(/^\//,"")+(knop.endsWith("/")?"index.html":"");
 if(!html[doel]){bad++;console.log("  TAALKNOP KAPOT",p,knop);continue}
 if(/noindex/.test(h)||p==="404.html")continue;
 if(alts[lang]!==url||!alts.nl||!alts.en||!alts["x-default"]){bad++;console.log("  HREFLANG",p,JSON.stringify(alts))}
 const terug=(html[doel].match(/<a class="lang" href="([^"]+)"/)||[])[1];
 if(terug!==url){bad++;console.log("  TAALKNOP NIET WEDERZIJDS",p,knop,terug)}
 if(lang==="en"){const z=h.replace(/<script[\s\S]*?<\/script>/g," ").replace(/<head>[\s\S]*?<\/head>/," ").replace(/<[^>]+>/g," ");
  const m=z.match(NL_IN_EN);if(m){bad++;console.log("  NEDERLANDS OP EN-PAGINA",p,JSON.stringify(m[0]))}
  if(/\bcertified\b|Qualified Person|we are an? (NEN 3140 )?Skilled Person/i.test(z)){bad++;console.log("  VERBODEN FORMULERING (EN)",p)}
  if(/breakdown service/i.test(z)&&!p.startsWith("en/knowledge-base/")){bad++;console.log("  STORINGSDIENST BUITEN KENNISBANK",p)}}}
// SEO fase 2: lengte title (≤ 60) en description (≤ 155) op indexeerbare pagina's; sitemap bevat precies de indexeerbare pagina's met taalalternatieven.
const ont=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
const indexeerbaar=new Set();
for(const p of pages){const h=html[p];if(/noindex/.test(h)||/http-equiv="refresh"/.test(h)||p==="404.html")continue;
 indexeerbaar.add("/"+p.replace(/index\.html$/,""));
 const title=ont((h.match(/<title>(.*?)<\/title>/)||[])[1]||""),desc=ont((h.match(/name="description" content="([^"]*)"/)||[])[1]||"");
 if(title.length>60){bad++;console.log("  TITLE TE LANG",title.length,p,JSON.stringify(title))}
 if(!desc||desc.length>155){bad++;console.log("  DESCRIPTION",desc.length,p)}}
const sm=fs.readFileSync(path.join(root,"sitemap.xml"),"utf8");
if(!/^<\?xml[^>]*\?>\s*<urlset [^>]*xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"[^>]*>[\s\S]*<\/urlset>\s*$/.test(sm)){bad++;console.log("  SITEMAP structuur")}
const smUrls=[...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m=>m[1]);
const smLocs=new Set();
for(const u of smUrls){const loc=(u.match(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/)||[])[1];smLocs.add(loc);
 if(!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(u)){bad++;console.log("  SITEMAP lastmod",loc)}
 if(!indexeerbaar.has(loc)){bad++;console.log("  SITEMAP bevat niet-indexeerbare url",loc)}
 const al={};for(const m of u.matchAll(/hreflang="([\w-]+)" href="https:\/\/[^/]+([^"]*)"/g))al[m[1]]=m[2];
 if(!al.nl||!al.en||!al["x-default"]||(al.nl!==loc&&al.en!==loc)||!indexeerbaar.has(al.nl)||!indexeerbaar.has(al.en)){bad++;console.log("  SITEMAP alternates",loc,JSON.stringify(al))}}
for(const u of indexeerbaar)if(!smLocs.has(u)){bad++;console.log("  NIET IN SITEMAP",u)}
// Formulieren: endpoint op elke pagina, uploadveld alleen als formulierUpload aan staat.
const cf=JSON.parse(fs.readFileSync(path.join(root,"site.config.json"),"utf8"));
for(const p of pages){const h=html[p];if(/http-equiv="refresh"/.test(h))continue;
 if(cf.formulierEndpoint&&!h.includes(`data-endpoint="${cf.formulierEndpoint}"`)){bad++;console.log("  FORMULIER zonder endpoint",p)}
 if(!cf.formulierUpload&&/type="file"/.test(h)){bad++;console.log("  UPLOADVELD terwijl formulierUpload uit staat",p)}}
const lic=JSON.parse(fs.readFileSync(path.join(root,"content/fotos.json"),"utf8")),lg=JSON.parse(fs.readFileSync(path.join(root,"content/logos.json"),"utf8"));
for(const f of lic)if(!f.bron||!f.licentie||!f.alt){bad++;console.log("  FOTO zonder bron/licentie/alt",f.naam)}
for(const l of lg)if(!l.bron){bad++;console.log("  LOGO zonder bron",l.naam)}
console.log("links gecontroleerd:",n,"fouten:",bad);
if(bad)process.exit(1);
