/* Motor de la demo: carta con +, nota tipo ticket, WhatsApp y horario. Los datos vienen en CFG. */
(function(){
const $=s=>document.querySelector(s);
const eur=n=>n.toFixed(2).replace(".",",")+" €";
const K=CFG.clave;

/* aplanar la carta: cada plato puede tener 1 precio o 2 (con nombres de variante del grupo) */
const todos=[];
CFG.carta.forEach(s=>s.g.forEach(g=>g.p.forEach(p=>{
  const pr=Array.isArray(p[2])?p[2]:[p[2]];
  todos.push({s:s.id,n:p[0],d:p[1],pr,v:pr.length>1?(g.v||["",""]):[""]});
})));
const linea=k=>{const [i,v]=k.split(".").map(Number);const p=todos[i];return{p,precio:p.pr[v],nombre:p.v[v]?`${p.n} (${p.v[v].toLowerCase()})`:p.n}};

let nota=JSON.parse(localStorage.getItem(K+"-nota")||"{}");
let modo=localStorage.getItem(K+"-modo")||CFG.modos[0].m;
if(!CFG.modos.some(m=>m.m===modo))modo=CFG.modos[0].m;
const guardar=()=>{localStorage.setItem(K+"-nota",JSON.stringify(nota));localStorage.setItem(K+"-modo",modo)};

function pintarCarta(){
  $("#chips").innerHTML=CFG.carta.map((s,k)=>`<button class="chip${k?"":" on"}" data-ir="${s.id}">${s.t}</button>`).join("");
  let idx=0;
  $("#menu").innerHTML=CFG.carta.map(s=>`<div class="seccion" id="s-${s.id}"><h3>${s.t}</h3>${s.sub?`<p class="sub">${s.sub}</p>`:""}${s.g.map(g=>`<div class="grupo"><div class="grupo-cab"><h4>${g.t}</h4>${g.img?`<img loading="lazy" src="img/${g.img}" alt="">`:""}</div>${g.nota?`<p class="nota-g">${g.nota}</p>`:""}${g.p.map(()=>{const i=idx++,p=todos[i];
    const der=p.pr.length>1
      ?`<div class="vars">${p.pr.map((x,v)=>`<button class="var" type="button" data-add="${i}.${v}"><span>${p.v[v]}</span><b>${eur(x)}</b><i>+</i></button>`).join("")}</div>`
      :`<div class="der"><span class="p">${eur(p.pr[0])}</span><button class="mas" type="button" aria-label="Añadir ${p.n}" data-add="${i}.0">+</button></div>`;
    return `<div class="plato${p.pr.length>1?" doble":""}"><div class="n">${p.n}</div>${p.d?`<div class="d">${p.d}</div>`:""}${der}</div>`}).join("")}</div>`).join("")}</div>`).join("");
  pintarBotones();
}
function pintarBotones(){
  document.querySelectorAll("[data-add]").forEach(b=>{const q=nota[b.dataset.add]||0;const t=b.classList.contains("var")?b.querySelector("i"):b;t.textContent=q?q:"+";b.classList.toggle("con",!!q)});
  const n=Object.values(nota).reduce((a,b)=>a+b,0);
  $("#cuenta").textContent=n;$("#cuenta").classList.toggle("si",n>0);
}
document.addEventListener("click",e=>{
  const ir=e.target.closest("[data-ir]");
  if(ir){$("#s-"+ir.dataset.ir).scrollIntoView({behavior:"smooth"});}
  const add=e.target.closest("[data-add]");
  if(add){const k=add.dataset.add;nota[k]=(nota[k]||0)+1;guardar();pintarBotones();toast(`Apuntado: ${linea(k).nombre}`);}
  const vs=e.target.closest("[data-visor]");
  if(vs){$("#visorImg").src=vs.dataset.visor;$("#visor").classList.add("on");}
});
const obs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id=en.target.id.slice(2);document.querySelectorAll(".chip").forEach(c=>{const on=c.dataset.ir===id;c.classList.toggle("on",on);if(on)c.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})})}}),{rootMargin:"-45% 0px -50% 0px"});

/* cuentas del ticket con los suplementos reales de cada local */
function cuentas(){
  const ks=Object.keys(nota).filter(k=>nota[k]>0);
  let sub=0,uds=0;const lin=ks.map(k=>{const l=linea(k),q=nota[k];sub+=l.precio*q;uds+=q;return{k,q,nombre:l.nombre,imp:l.precio*q}});
  const m=CFG.modos.find(x=>x.m===modo);let sup=0;
  if(m.fijo)sup+=m.fijo;if(m.porProd)sup+=m.porProd*uds;
  const aviso=m.min&&sub<m.min?`El reparto es para pedidos de más de ${eur(m.min)}. Te faltan ${eur(m.min-sub)}.`:"";
  return{ks,lin,sub,sup,supTxt:m.txt||"",tot:sub+(ks.length?sup:0),aviso};
}
function pintarNota(){
  const d=new Date();$("#tFecha").textContent=d.toLocaleDateString("es-ES")+" "+d.toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});
  $("#tModo").innerHTML=CFG.modos.map(m=>`<button type="button" data-m="${m.m}" class="${m.m===modo?"on":""}">${m.m}</button>`).join("");
  const c=cuentas();
  if(!c.ks.length){$("#tLineas").innerHTML=`<div class="t-vacia"><b>NOTA EN BLANCO</b><br>Abre la carta y apunta con el + lo que quieras pedir.<br><br><a href="#carta" id="irCarta">Ir a la carta</a></div>`;return}
  $("#tLineas").innerHTML=c.lin.map(l=>`<div class="t-lin"><div class="ctl"><button type="button" data-menos="${l.k}">−</button><b>${l.q}</b><button type="button" data-mas="${l.k}">+</button></div><div>${l.nombre}</div><div>${eur(l.imp)}</div></div>`).join("")
    +(c.sup?`<div class="t-sup"><span>${c.supTxt}</span><span>${eur(c.sup)}</span></div>`:"")
    +`<div class="t-tot"><span>TOTAL</span><span>${eur(c.tot)}</span></div>`+(c.aviso?`<p class="t-ojo">${c.aviso}</p>`:"");
}
function abrir(){pintarNota();$("#panel").classList.add("on");$("#velo").classList.add("on")}
function cerrar(){$("#panel").classList.remove("on");$("#velo").classList.remove("on")}
$("#abrirNota").onclick=abrir;$("#cerrarNota").onclick=cerrar;$("#velo").onclick=cerrar;
document.querySelectorAll("[data-abrir-nota]").forEach(b=>b.onclick=abrir);
$("#panel").addEventListener("click",e=>{
  const m=e.target.closest("[data-mas]"),n=e.target.closest("[data-menos]"),md=e.target.closest("[data-m]");
  if(m){nota[m.dataset.mas]++;}
  if(n){const k=n.dataset.menos;nota[k]--;if(nota[k]<=0)delete nota[k];}
  if(md){modo=md.dataset.m;}
  if(e.target.id==="irCarta"){cerrar();}
  if(m||n||md){guardar();pintarNota();pintarBotones();}
});
$("#tNotas").value=localStorage.getItem(K+"-notas")||"";
$("#tNotas").oninput=e=>localStorage.setItem(K+"-notas",e.target.value);
$("#vaciar").onclick=()=>{nota={};$("#tNotas").value="";localStorage.removeItem(K+"-notas");guardar();pintarNota();pintarBotones();toast("Nota vacía")};
function texto(){
  const c=cuentas();if(!c.ks.length)return"";
  return `Hola, quería pedir en ${CFG.nombre} (${modo.toLowerCase()}):\n${c.lin.map(l=>`${l.q} x ${l.nombre} · ${eur(l.imp)}`).join("\n")}${c.sup?`\n${c.supTxt}: ${eur(c.sup)}`:""}\nTotal: ${eur(c.tot)}${$("#tNotas").value?`\nNotas: ${$("#tNotas").value}`:""}`;
}
$("#copiar").onclick=async()=>{const t=texto();if(!t){toast("La nota está vacía");return}try{await navigator.clipboard.writeText(t);toast("Nota copiada")}catch{toast("No se pudo copiar")}};
$("#whats").onclick=()=>{const t=texto();if(!t){toast("Apunta algo antes");return}window.open(`https://wa.me/${CFG.whats}?text=${encodeURIComponent(t)}`,"_blank","noopener")};
$("#cerrarVisor").onclick=()=>$("#visor").classList.remove("on");
let tt;function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>el.classList.remove("on"),1600)}
window.toast=toast;

/* horario: horas > 24 = después de medianoche (19–26 es de 19:00 a 02:00) */
if(CFG.H){
  const H=CFG.H,DIAS=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const hh=h=>String(Math.floor(h%24)).padStart(2,"0")+":"+String(Math.round(h%1*60)).padStart(2,"0");
  const estado=()=>{
    const d=new Date(),dia=d.getDay(),h=d.getHours()+d.getMinutes()/60,r=H[dia],ay=H[(dia+6)%7];
    if(ay&&ay[1]>24&&h<ay[1]-24)return{a:true,t:`Abierto ahora · cierra a las ${hh(ay[1])}`};
    if(r&&h>=r[0]&&h<r[1])return{a:true,t:`Abierto ahora · cierra a las ${hh(r[1])}`};
    for(let k=0;k<8;k++){const dd=(dia+k)%7,rr=H[dd];if(!rr)continue;if(k===0&&h<rr[0])return{a:false,t:`Cerrado · abre hoy a las ${hh(rr[0])}`};if(k>0)return{a:false,t:`Cerrado · abre ${k===1?"mañana":"el "+DIAS[dd].toLowerCase()} a las ${hh(rr[0])}`}}
  };
  const pintar=()=>{
    const e=estado(),hoy=new Date().getDay();
    if($("#estadoHero")){$("#estadoHero span").textContent=e.t;$("#estadoHero").classList.toggle("cerrado",!e.a);}
    $("#ahora").textContent=(e.a?"● ":"○ ")+e.t;$("#ahora").classList.toggle("cerrado",!e.a);
    $("#dias").innerHTML=[1,2,3,4,5,6,0].map(k=>`<div class="dia${k===hoy?" hoy":""}"><span>${DIAS[k]}</span><span${H[k]?"":' class="c"'}>${H[k]?hh(H[k][0])+" – "+hh(H[k][1]):"Cerrado"}</span></div>`).join("");
  };
  pintar();setInterval(pintar,60000);
}

pintarCarta();
document.querySelectorAll(".seccion").forEach(s=>obs.observe(s));
})();
