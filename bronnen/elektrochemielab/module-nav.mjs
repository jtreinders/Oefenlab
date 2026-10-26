const MODULES=[{id:"daniellcel",file:"daniellcel-prototype.html",label:"1 · Daniellcel"},{id:"energiebronnen",file:"energiebronnen-prototype.html",label:"2 · Accu en brandstofcel"},{id:"energie",file:"energie-prototype.html",label:"3 · Rendement"},{id:"transitie",file:"transitie-prototype.html",label:"4 · Energietransitie"}];
const KEY="oefenlab-elektrochemie-geopend-v1";
function load(){try{const x=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(x)?x.filter(id=>MODULES.some(m=>m.id===id)):[]}catch{return []}}
function save(ids){try{localStorage.setItem(KEY,JSON.stringify(ids))}catch{}}
const current=MODULES.find(m=>location.pathname.endsWith("/"+m.file));
if(current){const opened=new Set(load());opened.add(current.id);save([...opened])}
const style=document.createElement("style");
style.textContent=".elektro-route{margin:14px auto 18px;max-width:1100px;padding:12px;background:#fff;border:1px solid #d1d9e6;border-radius:12px;font:15px/1.45 Arial,sans-serif;color:#243149}.elektro-route__links{display:flex;flex-wrap:wrap;gap:8px}.elektro-route a{display:inline-flex;align-items:center;padding:10px 12px;min-height:44px;border:2px solid #cbd5e1;border-radius:8px;text-decoration:none;color:#35215f;background:white}.elektro-route a[aria-current=page]{background:#6d28d9;border-color:#6d28d9;color:white;font-weight:bold}.elektro-route a:focus-visible{outline:3px solid #6d28d9;outline-offset:2px}.elektro-route__caption{margin:7px 0 0;color:#56647b;font-size:13px}";document.head.append(style);
if(current){
 const nav=document.createElement("nav");nav.className="elektro-route";nav.setAttribute("aria-label","Elektrochemielab: onderdelen");
 const title=document.createElement("p");title.textContent="Elektrochemielab · ontwikkelversie";title.style.margin="0 0 8px";title.style.fontWeight="bold";nav.append(title);
 const links=document.createElement("div");links.className="elektro-route__links";
 const back=document.createElement("a");back.href="./index.html";back.textContent="Overzicht";links.append(back);
 MODULES.forEach(m=>{const a=document.createElement("a");a.href="./"+m.file;a.textContent=m.label;if(m.id===current.id)a.setAttribute("aria-current","page");links.append(a)});nav.append(links);
 const caption=document.createElement("p");caption.className="elektro-route__caption";caption.textContent="Alleen geopende onderdelen worden lokaal onthouden, geen scores of beheersing.";nav.append(caption);document.body.insertBefore(nav,document.body.firstChild);
}else{
 const count=document.getElementById("visitCount"),ids=new Set(load());
 if(count)count.textContent=ids.size+" van "+MODULES.length+" onderdelen geopend op dit apparaat (geen beheersingsscore).";
 document.querySelectorAll("[data-module-id]").forEach(card=>{const status=card.querySelector("[data-visit-status]");if(status)status.textContent=ids.has(card.getAttribute("data-module-id"))?"Eerder geopend":"Nog niet geopend"});
 const reset=document.getElementById("resetVisits");if(reset)reset.addEventListener("click",()=>{save([]);location.reload()});
}