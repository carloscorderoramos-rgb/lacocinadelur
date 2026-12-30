/* =====================================================================
   LO QUE CAMBIA EN EL DÍA A DÍA. Todo está aquí arriba.
   ===================================================================== */
const ZONA = "Europe/Madrid";

// WhatsApp del negocio: 34 y el número, sin espacios. Vacío, WhatsApp pide elegir contacto.
const WHATSAPP = "";

// Horario de domingo a sábado. Un día de cierre se pone como null.
const HORARIO = [["12:00","16:00"],["12:00","16:00"],["12:00","16:00"],["12:00","16:00"],["12:00","16:00"],["12:00","16:00"],["12:00","16:00"]];

// LA PIZARRA. Copiada de una foto de la pizarra del local, de un sábado.
const PIZARRA = { dia:"Sábado", platos:[
  { id:"pz-potaje",     img:"garbanzos",   nombre:"Potaje de garbanzos",     precio:2.50 },
  { id:"pz-lentejas",   img:"lentejas",    nombre:"Lentejas",                precio:2.50 },
  { id:"pz-macarrones", img:"macarrones",  nombre:"Macarrones con verduras", precio:2.50 },
  { id:"pz-sanjacobos", img:"sanjacobos",  nombre:"San Jacobos",        uds:2, precio:2.50 },
  { id:"pz-rusos",      img:"rusos",       nombre:"Filetes rusos",      uds:2, precio:2.50 },
  { id:"pz-alitas",     img:"alitas",      nombre:"Alitas",                  precio:2.50 },
  { id:"pz-pollo",      img:"pollohorno",  nombre:"Pollo al horno",          precio:2.50 },
  { id:"pz-huevos",     img:"huevosrotos", nombre:"Huevos rotos",            precio:2.50 },
  { id:"pz-merluza",    img:"merluza",     nombre:"Filetes de merluza", uds:2, precio:3.00 },
  { id:"pz-sepia",      img:"sepia",       nombre:"Sepia",                   precio:4.00 },
  { id:"pz-chipiron",   img:"chipiron",    nombre:"Chipirón",                precio:4.00 }
]};

// Primero y segundo. Si un plato ya no está en la pizarra, la pareja desaparece sola.
const PAREJAS = [["pz-lentejas","pz-sanjacobos"],["pz-potaje","pz-pollo"],["pz-macarrones","pz-merluza"]];

// Platos de la casa: el precio se confirma al encargar.
const CASA = [
  { img:"croquetas", corto:"Croquetas", nombre:"Croquetas", texto:"Hechas a mano. Lourdes se llama a sí misma «la reina de las croquetas».", fondo:"#2450a8", platos:[
    { id:"cr-morcilla", nombre:"Croquetas de morcilla de Burgos con pimientos del piquillo", corto:"De morcilla de Burgos con pimientos del piquillo" },
    { id:"cr-pate",     nombre:"Croquetas de paté con frutos secos", corto:"De paté con frutos secos" },
    { id:"cr-bacon",    nombre:"Croquetas de bacon con queso de cabra", corto:"De bacon con queso de cabra" }]},
  { img:"paella", gran:true, corto:"Paella", nombre:"Paella valenciana", texto:"La de siempre, hecha en el día. Mejor si la encargas con antelación.", fondo:"#1b5b43", platos:[{ id:"ar-paella", nombre:"Paella valenciana" }]},
  { img:"ensaladilla", corto:"Ensaladilla rosa", nombre:"Ensaladilla rosa", texto:"La ensaladilla de la casa. No se parece a ninguna otra.", fondo:"#f19a94", claro:true, platos:[{ id:"pi-rosa", nombre:"Ensaladilla rosa" }]},
  { img:"arrozhorno", barro:true, corto:"Arroz al horno", nombre:"Arroz al horno", texto:"El de toda la vida: garbanzos, morcilla y la cabeza de ajos en el centro.", fondo:"#ffc438", claro:true, platos:[{ id:"ar-horno", nombre:"Arroz al horno" }]},
  { img:"berenjenas", corto:"Berenjenas", nombre:"Berenjenas rellenas", texto:"Al horno, en su propia piel.", fondo:"#5a2a66", platos:[
    { id:"pi-berenjena-sobrasada", nombre:"Berenjenas rellenas de sobrasada ibérica", corto:"De sobrasada ibérica" },
    { id:"pi-berenjena-atun", nombre:"Berenjenas con atún y verduras", corto:"De atún y verduras" }]},
  { img:"rabo", barro:true, corto:"Rabo de toro", nombre:"Rabo de toro", texto:"Guisado sin prisa, hasta que se separa solo del hueso.", fondo:"#b9341d", platos:[{ id:"ca-rabo", nombre:"Rabo de toro" }]}
];
const RESTO = [
  { id:"ca-ast", nombre:"Pollo a l'ast con patatas", uno:"pollo a l'ast con patatas", varios:"pollos a l'ast con patatas" },
  { id:"ar-habas", nombre:"Arroz de habas con blanco y negro" },
  { id:"ar-costra", nombre:"Arroz en costra" },
  { id:"pi-pulpo", nombre:"Ensaladilla de pulpo" },
  { id:"pi-camembert", nombre:"Camembert frito con mermelada de frambuesa" },
  { id:"pi-pepito-morcilla", nombre:"Pepitos de morcilla con manzana" },
  { id:"pi-pepito-espinacas", nombre:"Pepitos de espinacas con queso de cabra" },
  { id:"ca-codillo", nombre:"Codillo" },
  { id:"ca-manitas", nombre:"Manitas de cerdo" },
  { id:"ca-solomillo", nombre:"Solomillo con hojaldre" },
  { id:"ca-canela", nombre:"Pollo a la canela" }
];
/* ===================== fin de lo que cambia ===================== */

{
const $ = id => document.getElementById(id);
const crea = (et, clase, texto) => { const e = document.createElement(et); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
const icono = n => { const s = document.createElementNS("http://www.w3.org/2000/svg","svg"), u = document.createElementNS("http://www.w3.org/2000/svg","use"); s.setAttribute("aria-hidden","true"); u.setAttribute("href","#i-" + n); s.append(u); return s; };
const imagen = (n, w = 560, h = w) => { const i = crea("img"); i.src = "img/" + n + ".webp"; i.alt = ""; i.width = w; i.height = h; i.loading = "lazy"; i.decoding = "async"; return i; };
const boton = (clase, aria) => { const b = crea("button", clase); b.type = "button"; if (aria) b.setAttribute("aria-label", aria); return b; };
const euros = n => new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(n);
const entre = (v, a, b) => Math.min(b, Math.max(a, v));
const mueve = document.documentElement.classList.contains("mov");
const DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];

/* ---------- Catálogo ---------- */
const PLATOS = new Map();
PIZARRA.platos.forEach(p => PLATOS.set(p.id, p));
CASA.forEach(g => g.platos.forEach(p => PLATOS.set(p.id, { ...p, img:g.img, gran:g.gran })));
RESTO.forEach(p => PLATOS.set(p.id, p));
const completo = p => p.uds ? p.nombre + " (" + p.uds + " unidades)" : p.nombre;
const enPizarra = p => (p.uds ? p.uds + " " : "") + p.nombre;
const minus = t => /^San /.test(t) ? t : t[0].toLowerCase() + t.slice(1);
const pide = (p, n) => n + " " + (p.uno ? (n === 1 ? p.uno : p.varios) : (n === 1 ? "ración" : "raciones") + " de " + minus(completo(p)));
const foto = p => p.img || "envase";

/* ---------- Hoy, en hora de València ---------- */
function ahora(){
  const f = Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:ZONA,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { dia:new Date(Date.UTC(+f.year, f.month - 1, +f.day, 12)), hora:f.hour + ":" + f.minute };
}
function estado(){
  const { dia, hora } = ahora(), i = dia.getUTCDay(), h = HORARIO[i];
  if (h && hora >= h[0] && hora < h[1]) return { abierto:true, texto:"Abierto ahora, hasta las " + h[1] };
  if (h && hora < h[0]) return { abierto:false, pronto:true, texto:"Hoy abrimos a las " + h[0] };
  for (let k = 1; k <= 7; k++){ const s = HORARIO[(i + k) % 7]; if (s) return { abierto:false, texto:"Cerrado ahora. Abrimos " + (k === 1 ? "mañana" : "el " + DIAS[(i + k) % 7]) + " a las " + s[0] }; }
  return { abierto:false, texto:"Cerrado" };
}
const E = estado();
$("estado").textContent = $("persiana-texto").textContent = E.texto;
$("estado").classList.toggle("cerrado", !E.abierto && !E.pronto);
$("persiana").classList.toggle("cerrada", !E.abierto);

/* ---------- El encargo se recuerda en este navegador ---------- */
const encargo = new Map(), CLAVE = "lur-encargo-v1";
try { JSON.parse(localStorage.getItem(CLAVE) || "[]").forEach(([id, n]) => { if (PLATOS.has(id) && n > 0) encargo.set(id, Math.min(99, n | 0)); }); } catch (e) {}
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...encargo])); } catch (e) {} };
const di = t => { $("anuncio").textContent = t; };
function cambia(id, d, desde){
  const antes = encargo.get(id) || 0, n = entre(antes + d, 0, 99);
  if (n) encargo.set(id, n); else encargo.delete(id);
  guarda();
  if (d > 0){ di(completo(PLATOS.get(id)) + ", añadido"); sirve(id, desde, !antes); }
  pinta();
}
function resumen(){
  let raciones = 0, importe = 0, sin = 0;
  encargo.forEach((n, id) => { const p = PLATOS.get(id); raciones += n; if (p.precio != null) importe += p.precio * n; else sin++; });
  return { raciones, importe, sin };
}

/* ---------- La pizarra ---------- */
$("pizarra-dia").textContent = PIZARRA.dia; $("pizarra-dia").className = "escribe"; $("pizarra-dia").style.display = "inline-block";
$("desde").textContent = euros(Math.min(...PIZARRA.platos.map(p => p.precio)));
const marcadores = [];   // funciones que ponen al día cada control de «añadir»
PIZARRA.platos.forEach((p, i) => {
  const li = crea("li","renglon"), l = boton("linea","Añadir " + completo(p) + ", " + euros(p.precio));
  l.append(imagen(p.img), crea("span","escribe",enPizarra(p)), crea("b","escribe num",euros(p.precio)));
  li.style.setProperty("--t", Math.round(260 + 620 * (1 - Math.pow(.86, i))) + "ms");
  const paso = crea("div","paso"), menos = boton("menos","Quitar " + p.nombre), mas = boton("mas");
  menos.append(icono("menos")); paso.append(menos, mas);
  const dibujo = l.firstChild;
  l.onclick = mas.onclick = () => cambia(p.id, 1, dibujo); menos.onclick = () => cambia(p.id, -1);
  li.onpointerenter = e => { if (e.pointerType === "mouse") prueba(p.id); }; li.onpointerleave = () => prueba(null);
  l.onfocus = () => { if (l.matches(":focus-visible")) prueba(p.id); }; l.onblur = () => prueba(null);
  li.append(l, paso); $("renglones").append(li);
  marcadores.push(() => { const c = encargo.get(p.id) || 0; li.classList.toggle("dentro", c > 0); mas.replaceChildren(c ? document.createTextNode(c) : icono("mas")); mas.setAttribute("aria-label", "Añadir " + p.nombre + (c ? ". Llevas " + c : "")); });
});

/* ---------- La mesa: cada plato que añades se sirve ---------- */
const $redonda = $("redonda"), $puestos = $("puestos"), $probar = $("probar"), puestos = new Map(), CABEN = 9;
function prueba(id){
  const ok = id && !encargo.has(id);
  if (ok){ const p = PLATOS.get(id); $probar.src = "img/" + p.img + ".webp"; $probar.style.setProperty("--w", p.gran ? 40 : 30); }
  $probar.classList.toggle("ve", !!ok); $redonda.classList.toggle("mira", !!ok);
}
function ponMesa(){
  const ids = [...encargo.keys()].slice(-CABEN);
  puestos.forEach((el, id) => { if (!ids.includes(id)){ puestos.delete(id); if (mueve) el.firstChild.animate([{scale:1,opacity:1},{scale:.6,opacity:0}],{duration:180,easing:"ease-in"}).onfinish = () => el.remove(); else el.remove(); } });
  ids.forEach((id, i) => {
    const p = PLATOS.get(id), n = encargo.get(id), a = -52 + i * 360 / Math.max(ids.length, 3) + "deg";
    let el = puestos.get(id);
    if (!el){
      el = boton("puesto" + (p.img ? "" : " env")); el.style.setProperty("--w", p.gran ? 40 : p.img ? 30 : 28); el.style.setProperty("--a", a);
      el.append(p.img ? imagen(p.img, p.gran ? 746 : 560) : imagen("envase", 560, 440));
      if (!p.img) el.append(crea("span","rot",p.nombre));
      el.append(crea("b")); el.onclick = () => cambia(id, -1); $puestos.append(el); puestos.set(id, el);
    }
    el.style.setProperty("--a", a); el.style.zIndex = n > 1 ? 2 : 1; el.style.setProperty("--s", ids.length < 6 ? 1.2 : ids.length < 8 ? 1.08 : .96); el.lastChild.textContent = "×" + n; el.lastChild.hidden = n < 2; el.lastChild.style.display = n < 2 ? "none" : "";
    el.title = "Quitar " + p.nombre; el.setAttribute("aria-label", "Quitar " + p.nombre + ". Llevas " + n);
  });
  $redonda.classList.toggle("llena", ids.length > 0);
}
const aLaVista = new Set();
function sirve(id, desde, nuevo){
  prueba(null);
  if (!mueve || !desde) return;
  const p = PLATOS.get(id), a = desde.getBoundingClientRect(), enMesa = aLaVista.has("mesa");
  requestAnimationFrame(() => {   // la mesa y la bandeja ya están al día
    const el = puestos.get(id), meta = enMesa && el ? el : $("bandeja"); if (!meta) return;
    const b = (meta === el ? el : $("pila")).getBoundingClientRect(), f = imagen(foto(p)); f.loading = "eager"; f.className = "volando";
    const tam = meta === el ? el.offsetWidth : 62, de = Math.max(44, Math.min(a.width, 620)); f.style.width = tam + "px"; document.body.append(f);
    const x0 = a.left + a.width / 2 - tam / 2, y0 = a.top + a.height / 2 - tam / 2, x1 = b.left + b.width / 2 - tam / 2, y1 = b.top + b.height / 2 - tam / 2, alto = Math.min(150, 50 + Math.abs(x1 - x0) * .16), k = de / tam;
    const t = (x, y, s, g) => "translate(" + x + "px," + y + "px) scale(" + s + ") rotate(" + g + "deg)";
    if (meta === el && nuevo) el.style.visibility = "hidden";
    const v = f.animate([{ transform:t(x0, y0, k, 0), offset:0, easing:"cubic-bezier(.3,.6,.5,1)" }, { transform:t(x0 + (x1 - x0) * .5, Math.min(y0, y1) * .5 + Math.max(y0, y1) * .5 - alto, (k + 1.25) / 2, 90), offset:.5, easing:"cubic-bezier(.5,0,.8,.5)" }, { transform:t(x1, y1, meta === el ? 1.12 : .8, 180), offset:1 }], { duration:560 });
    v.finished.catch(() => {}).then(() => {
      f.remove(); el && (el.style.visibility = "");
      const q = meta === el ? el.firstChild : $("bandeja");
      q.animate(meta === el ? [{scale:1.13},{scale:.965,offset:.55},{scale:1}] : [{scale:1},{scale:1.045,offset:.4},{scale:1}], { duration:300, easing:"ease-out" });
      if (meta === el) puestos.forEach((o, i) => { if (o !== el) o.firstChild.animate([{translate:"0 0"},{translate:"0 -3px"},{translate:"0 0"}], { duration:220, easing:"ease-out" }); });
    });
  });
}

/* ---------- Primero y segundo ---------- */
{
  const vale = PAREJAS.filter(d => d.every(id => PLATOS.has(id))); let min = Infinity;
  if (!vale.length) $("parejas").hidden = true;
  vale.forEach(d => {
    const [a, b] = d.map(id => PLATOS.get(id)), suma = a.precio + b.precio; min = Math.min(min, suma);
    const art = crea("article","pareja"), duo = crea("div","duo"), pie = crea("div","cobro"), bt = boton("boton"); bt.textContent = "Añadir los dos";
    duo.append(imagen(a.img), imagen(b.img)); pie.append(crea("b","num",euros(suma)), bt);
    bt.onclick = () => { cambia(d[0], 1, duo.children[0]); setTimeout(() => cambia(d[1], 1, duo.children[1]), mueve ? 130 : 0); };
    art.append(duo, crea("p",null,a.nombre + " y " + (b.uds ? b.uds + " " : "") + minus(b.nombre)), pie); $("tira").append(art);
  });
  if (min < Infinity) $("pareja-min").textContent = euros(min).replace(",00", "");
}

/* ---------- Platos de la casa: ruedan al deslizar ---------- */
const sabor = (p, txt, dib) => {
  const b = boton("sabor"), i = crea("i"); i.append(icono("mas")); b.append(crea("span",null,txt), i); b.onclick = () => cambia(p.id, 1, dib || i);
  marcadores.push(() => { const n = encargo.get(p.id) || 0; b.classList.toggle("dentro", n > 0); i.replaceChildren(n ? document.createTextNode(n) : icono("mas")); b.setAttribute("aria-label", "Añadir " + p.nombre + (n ? ". Llevas " + n : "")); });
  return b;
};
const $carril = $("carril"), $casa = $("casa"), estrellas = CASA.map((g, k) => {
  const s = crea("article","estrella"), r = crea("div","rueda" + (g.gran ? " gran" : g.barro ? " barro" : "")), im = imagen("g-" + g.img, g.gran ? 1280 : 1000), d = crea("div","dice");
  r.append(im); d.append(crea("h3",null,g.nombre), crea("p",null,g.texto));
  if (g.platos.length > 1){ const l = crea("div","sabores"); g.platos.forEach(p => l.append(sabor(p, p.corto, im))); d.append(l); }
  else { const p = g.platos[0], b = boton("boton claro"); b.onclick = () => cambia(p.id, 1, im); marcadores.push(() => { const n = encargo.get(p.id) || 0; b.textContent = n ? "Añadir otra. Llevas " + n : "Añadir al encargo"; }); d.append(b); }
  s.append(r, d); $carril.append(s);
  const li = crea("li"), b = boton(); b.textContent = g.corto; b.onclick = () => ve(k); li.append(b); $("indice").append(li);
  return { s, r, im, b, g };
});
let activa = -1, tinte = null;
// el color nuevo se abre desde el plato que llega
function tine(g, primera){
  const v = $("velo"), antes = $casa.dataset.fondo; $casa.dataset.fondo = g.fondo;
  if (tinte){ tinte.onfinish = null; tinte.cancel(); }
  if (primera || !mueve){ $casa.style.setProperty("--fondo", g.fondo); return; }
  $casa.style.setProperty("--fondo", antes); v.style.background = g.fondo;
  const r = estrellas[0].r, D = r.offsetWidth, x = margen() + D / 2, y = $carril.offsetTop + r.offsetTop + D / 2, R = Math.hypot(Math.max(x, $casa.offsetWidth - x), Math.max(y, $casa.offsetHeight - y));
  tinte = v.animate([{ clipPath:`circle(${D * .3}px at ${x}px ${y}px)` }, { clipPath:`circle(${R}px at ${x}px ${y}px)` }], { duration:640, easing:"cubic-bezier(.45,0,.15,1)" });
  tinte.onfinish = () => { $casa.style.setProperty("--fondo", g.fondo); tinte = null; };
}
const margen = () => parseFloat(getComputedStyle($carril).paddingLeft);
function ve(k){ k = entre(k, 0, estrellas.length - 1); $carril.scrollTo({ left:estrellas[k].s.offsetLeft - $carril.offsetLeft - margen(), behavior:mueve ? "smooth" : "auto" }); }
function rueda(){
  const x = $carril.scrollLeft, m = margen(), base = $carril.offsetLeft; let mejor = 0, d0 = Infinity;
  estrellas.forEach((e, k) => { const o = e.s.offsetLeft - base - m - x, D = e.r.offsetWidth; if (mueve) e.im.style.transform = "rotate(" + (o / (D / 2) * 57.2958).toFixed(2) + "deg)"; if (Math.abs(o) < d0){ d0 = Math.abs(o); mejor = k; } });
  if ($carril.scrollLeft + $carril.clientWidth >= $carril.scrollWidth - 4) mejor = estrellas.length - 1;
  if (mejor !== activa){
    activa = mejor; const g = estrellas[mejor].g; [mejor, mejor + 1].forEach(k => { if (estrellas[k]) estrellas[k].im.loading = "eager"; });
    estrellas.forEach((e, k) => { e.s.classList.toggle("activa", k === mejor); e.b.setAttribute("aria-current", k === mejor); e.s.querySelectorAll("button").forEach(b => { b.tabIndex = k === mejor ? 0 : -1; }); });
    tine(g, !$casa.dataset.fondo); $casa.style.setProperty("--letra", g.claro ? "#16285c" : "#fff"); $casa.classList.toggle("claro", !!g.claro);
    $("cuantos").textContent = mejor + 1 + " de " + estrellas.length; $("antes").disabled = !mejor; $("despues").disabled = mejor === estrellas.length - 1;
  }
}
let rAF = 0; $carril.addEventListener("scroll", () => { if (!rAF) rAF = requestAnimationFrame(() => { rAF = 0; rueda(); }); }, { passive:true });
addEventListener("resize", rueda); $("antes").onclick = () => ve(activa - 1); $("despues").onclick = () => ve(activa + 1);
$carril.addEventListener("keydown", e => { const d = { ArrowRight:1, ArrowLeft:-1 }[e.key]; if (d){ e.preventDefault(); ve(activa + d); } });
RESTO.forEach(p => { const li = crea("li"); li.append(sabor(p, p.nombre)); $("resto").append(li); });

/* ---------- El tique ---------- */
const $dias = $("dias"), $hora = $("hora"), $nombre = $("nombre"), $notas = $("notas"), $enviar = $("enviar");
{
  const { dia, hora } = ahora(); let hechos = 0;
  for (let k = 0; k < 14 && hechos < 6; k++){
    const d = new Date(dia.getTime() + k * 864e5), h = HORARIO[d.getUTCDay()]; if (!h || (k === 0 && hora >= h[1])) continue; hechos++;
    const f = o => new Intl.DateTimeFormat("es-ES",{ timeZone:"UTC", ...o }).format(d), l = crea("label"), r = crea("input"), s = crea("span"); r.type = "radio"; r.name = "dia"; r.id = "dia-" + k; r.value = d.toISOString().slice(0, 10); r.dataset.largo = f({ weekday:"long", day:"numeric", month:"long" });
    const t = k === 0 ? "Hoy" : k === 1 ? "Mañana" : f({ weekday:"long" }); s.append(t[0].toUpperCase() + t.slice(1), crea("small",null,f({ day:"numeric", month:"short" }))); l.append(r, s); $dias.append(l);
  }
}
function horas(){
  const r = $dias.querySelector("input:checked"), antes = $hora.value, d = r ? new Date(r.value + "T12:00:00Z") : null, h = (d && HORARIO[d.getUTCDay()]) || HORARIO.find(Boolean) || ["12:00","16:00"], yo = ahora(), hoy = d && d.getTime() === yo.dia.getTime();
  const m = t => +t.slice(0, 2) * 60 + +t.slice(3), o = [["", "Me da igual"]]; for (let t = m(h[0]); t < m(h[1]); t += 30){ const s = String(t / 60 | 0).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); if (!hoy || s > yo.hora) o.push([s, "Sobre las " + s]); }
  $hora.replaceChildren(...o.map(([v, t]) => { const e = crea("option",null,t); e.value = v; return e; })); $hora.value = o.some(([v]) => v === antes) ? antes : "";
}
function mensaje(){
  const r = resumen(), d = $dias.querySelector("input:checked"), L = [];
  encargo.forEach((n, id) => { const p = PLATOS.get(id); L.push("• " + pide(p, n) + (p.precio != null ? " (" + euros(p.precio * n) + ")" : "")); });
  let t = "Hola, quiero hacer un encargo:\n\n" + (L.join("\n") || "• …");
  if (r.importe) t += "\n\nTotal: " + euros(r.importe) + (r.sin ? ", más los platos sin precio" : "");
  t += "\n\nPaso " + (d ? "el " + d.dataset.largo : "…") + ($hora.value ? ", sobre las " + $hora.value : "") + "\nA nombre de " + ($nombre.value.trim() || "…");
  if ($notas.value.trim()) t += "\n" + $notas.value.trim();
  return t + "\n\n¿Me lo confirmáis? Gracias.";
}
function escribe(){ const t = mensaje(); $("globo").textContent = t; $enviar.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t); }
$dias.addEventListener("change", () => { $("e-dia").hidden = true; horas(); escribe(); });
$hora.addEventListener("change", escribe); $notas.addEventListener("input", escribe);
$nombre.addEventListener("input", () => { if ($nombre.value.trim()) $("e-nombre").hidden = true; escribe(); });
$("tique").addEventListener("submit", e => { e.preventDefault(); $enviar.click(); });
$enviar.addEventListener("click", e => {
  const faltan = [[!encargo.size, "e-platos", $("vacio").querySelector("a")], [!$dias.querySelector("input:checked"), "e-dia", $dias.querySelector("input")], [!$nombre.value.trim(), "e-nombre", $nombre]];
  faltan.forEach(([mal, id]) => { $(id).hidden = !mal; }); const f = faltan.find(x => x[0]);
  if (f){ e.preventDefault(); f[2].focus({ preventScroll:true }); f[2].closest(".campo,.vacio").scrollIntoView({ block:"center", behavior:mueve ? "smooth" : "auto" }); }
});

/* ---------- Pintar todo lo que depende del encargo ---------- */
function pinta(){
  const r = resumen(), $l = $("lineas"), foco = document.activeElement?.dataset?.foco;
  marcadores.forEach(f => f()); ponMesa();
  $l.replaceChildren(...[...encargo].map(([id, n]) => {
    const p = PLATOS.get(id), li = crea("li"), t = crea("span","n",completo(p)), paso = crea("div","paso"), a = boton("menos","Quitar " + p.nombre), b = boton("mas","Añadir " + p.nombre);
    t.append(crea("small",null,p.precio != null ? euros(p.precio * n) : "Precio del día")); a.append(icono("menos")); b.append(icono("mas")); a.dataset.foco = "a" + id; b.dataset.foco = "b" + id; a.onclick = () => cambia(id, -1); b.onclick = () => cambia(id, 1); paso.append(a, crea("output",null,n), b);
    li.append(p.img ? imagen(p.img) : imagen("envase", 560, 440), t, paso); return li; }));
  if (foco) $l.querySelector('[data-foco="' + foco + '"]')?.focus({ preventScroll:true });
  $("vacio").hidden = !!r.raciones; $("totales").hidden = !r.raciones; if (r.raciones) $("e-platos").hidden = true;
  $("total").textContent = r.importe || !r.sin ? euros(r.importe) : "Por confirmar"; $("total-nota").textContent = r.sin ? (r.importe ? "Más " : "") + (r.sin === 1 ? "1 plato" : r.sin + " platos") + " con precio del día, que te confirmamos." : "Se paga al recogerlo.";
  const cuantas = r.raciones + (r.raciones === 1 ? " ración" : " raciones"), precio = r.importe ? euros(r.importe) + (r.sin ? " y " + r.sin + " por confirmar" : "") : "Precio por confirmar";
  $("b-cuantas").textContent = cuantas; $("b-precio").textContent = precio; $("pila").replaceChildren(...[...encargo.keys()].slice(-3).map(id => imagen(foto(PLATOS.get(id))))); $("pila").querySelectorAll("img").forEach(i => { i.loading = "eager"; });
  const c = $("cuenta-mesa"); c.replaceChildren(); if (r.raciones){ const a = crea("a","boton claro","Terminar el encargo"); a.href = "#encargo"; c.append(crea("span","num",cuantas + ", " + minus(precio)), a); } else c.textContent = "Tu mesa está vacía";
  bandeja(); escribe();
}
function bandeja(){ const v = encargo.size && !aLaVista.has("cuenta") && !aLaVista.has("tique"); $("bandeja").classList.toggle("fuera", !v); document.body.classList.toggle("con-bandeja", !!encargo.size); }

/* ---------- Qué hay a la vista ---------- */
const mira = (el, k, th) => el && new IntersectionObserver(es => es.forEach(e => { aLaVista[e.isIntersecting ? "add" : "delete"](k); bandeja(); }), { threshold:th }).observe(el);
mira($redonda, "mesa", .55); mira($("cuenta-mesa"), "cuenta", .9); mira($("tique"), "tique", .08);
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("ya"); o.disconnect(); } }), { threshold:.12 }).observe($("encerado"));

/* ---------- Lo que se mueve con la página ---------- */
{
  const $puesta = $("puesta"), $mercado = $("mercado"), $donde = $("donde"), $persiana = $("persiana"), $hecha = document.querySelector(".hecha"), pasos = [...$("pasos").children];
  const gen = [...document.querySelectorAll(".gen")].map(el => { const s = el.style; return { el, x:+s.getPropertyValue("--x"), y:+s.getPropertyValue("--y"), g:parseFloat(s.getPropertyValue("--g")), queda:"queda" in el.dataset }; }), caen = gen.filter(g => !g.queda);
  let pedido = 0;
  const paso = () => {
    pedido = 0; const vh = innerHeight, y = scrollY;
    if (y < $puesta.offsetTop + $puesta.offsetHeight) $puesta.style.setProperty("--p", entre(y / $puesta.offsetHeight, 0, 1).toFixed(3));
    $puesta.classList.toggle("quieto", y > $puesta.offsetTop + $puesta.offsetHeight);
    const m = $mercado.getBoundingClientRect();
    if (m.top < vh && m.bottom > 0){
      const p = entre(-m.top / Math.max(1, m.height - vh), 0, 1), u = "var(--u)";
      caen.forEach((q, i) => { const t = entre((p - .10 - i * .062) / .26, 0, 1), e = t * t * (3 - 2 * t), arco = Math.sin(Math.PI * t) * -9; q.el.style.transform = "translate(calc(" + (q.x * (1 - e)).toFixed(2) + "*" + u + "),calc(" + (q.y * (1 - e) + arco).toFixed(2) + "*" + u + ")) rotate(" + (q.g + e * (i % 2 ? 34 : -34)).toFixed(1) + "deg) scale(" + (1 + Math.sin(Math.PI * t) * .14 - e * .52).toFixed(3) + ")"; q.el.style.opacity = t > .86 ? ((1 - t) / .14).toFixed(2) : 1; });
      $hecha.style.opacity = entre((p - .34) / .42, 0, 1).toFixed(3); $("vaho-olla").style.opacity = entre((p - .78) / .16, 0, 1).toFixed(2);
      const k = p < .12 ? 0 : p < .74 ? 1 : 2; pasos.forEach((li, i) => { li.classList.toggle("ya", i <= k); li.classList.toggle("es", i === k); });
    }
    const d = $donde.getBoundingClientRect();
    if (d.top < vh && d.bottom > 0){ const alto = $persiana.offsetHeight, fin = E.abierto ? 86 : Math.max(150, alto * .27), t = entre((vh - d.top) / (vh * .92), 0, 1), k = t < .22 ? 0 : 1 - Math.pow(1 - (t - .22) / .78, 2.2); $persiana.style.transform = "translateY(" + (-(alto - fin) * k).toFixed(1) + "px)"; }
  };
  const avisa = () => { if (!pedido) pedido = requestAnimationFrame(paso); };
  if (mueve){ addEventListener("scroll", avisa, { passive:true }); addEventListener("resize", avisa); paso(); }
}

/* ---------- Lo escrito en el tique sobrevive a una recarga ---------- */
{
  const D = "lur-datos-v1", campos = () => JSON.stringify({ n:$nombre.value, t:$notas.value, h:$hora.value, d:$dias.querySelector("input:checked")?.value });
  let d = {}; try { d = JSON.parse(sessionStorage.getItem(D) || "{}"); } catch (e) {}
  $nombre.value = d.n || ""; $notas.value = d.t || ""; const r = d.d && $dias.querySelector('input[value="' + d.d + '"]'); if (r) r.checked = true;
  horas(); if (d.h && [...$hora.options].some(o => o.value === d.h)) $hora.value = d.h;
  $("tique").addEventListener("input", () => { try { sessionStorage.setItem(D, campos()); } catch (e) {} });
}

pinta(); rueda();
}
