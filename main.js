// WhatsApp da academia, só números com 55. Vazio: os botões levam ao Instagram.
const ZAP = "5518996066658";
const INSTA = "https://www.instagram.com/fight372/";
const link = t => ZAP ? `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}` : INSTA;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-zap]").forEach(a => { a.href = link(a.dataset.zap); a.target = "_blank"; a.rel = "noopener"; });
// ---------- horário (Wellhub): segunda a sexta 5h30 às 21h, sábado 8h às 12h. ?t=2026-12-28T18:30 simula
const q = new URLSearchParams(location.search).get("t");
const ag = q ? new Date(q + "Z") : new Date(new Date().toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" }).replace(" ", "T") + "Z");
const HORAS = [null, [330, 1260], [330, 1260], [330, 1260], [330, 1260], [330, 1260], [480, 720]], NOMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const hh = m => Math.floor(m / 60) + "h" + (m % 60 || ""), d = ag.getUTCDay(), min = ag.getUTCHours() * 60 + ag.getUTCMinutes();
const dm = x => String(x.getUTCMonth() + 1).padStart(2, 0) + "-" + String(x.getUTCDate()).padStart(2, 0);
const pascoa = a => { const g = a % 19, c = a / 100 | 0, h = (c - (c / 4 | 0) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a / 4 | 0) + i + 2 - c + (c / 4 | 0)) % 7, l = i - j, m = 3 + ((l + 40) / 44 | 0); return Date.UTC(a, m - 1, l + 28 - 31 * (m / 4 | 0)); };
const feriado = x => ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"].includes(dm(x)) || [-48, -47, -2, 60].some(k => dm(new Date(pascoa(x.getUTCFullYear()) + k * 864e5)) == dm(x));
const agora = $("#agora"), ate = $("#ate"), H = HORAS[d];
if (feriado(ag)) { agora.textContent = "Hoje é feriado"; ate.textContent = "Confirme o horário pelo WhatsApp"; }
else if (H && min >= H[0] && min < H[1]) { agora.textContent = "Aberta agora"; agora.className = "on"; ate.textContent = "Até as " + hh(H[1]); }
else { let k = H && min < H[0] ? 0 : 1; while (!HORAS[(d + k) % 7] || feriado(new Date(+ag + k * 864e5))) k++; agora.textContent = "Fechada agora"; ate.textContent = `Abre ${k == 0 ? "hoje" : k == 1 ? "amanhã" : NOMES[(d + k) % 7]} às ${hh(HORAS[(d + k) % 7][0])}`; }
$(`.dia[data-d="${d}"]`).classList.add("hoje");

// ---------- sacos balançam ao toque ou à passagem do mouse
if (!calmo) $$(".pend").forEach(p => { const vai = e => { if (p.classList.contains("bal")) return; const r = p.getBoundingClientRect(); p.style.setProperty("--g", (e.clientX && e.clientX > r.left + r.width / 2 ? 9 : -9) + "deg"); p.classList.add("bal"); }; p.addEventListener("pointerenter", vai); p.addEventListener("click", vai); p.addEventListener("animationend", () => p.classList.remove("bal")); });

// ---------- entradas, uma vez só
if (!calmo && "IntersectionObserver" in window) { document.documentElement.classList.add("js"); const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("v"); o.unobserve(e.target); } }), { threshold: .2 }); $$(".cab,.fotos,.ferro,.semana,.casas").forEach(e => o.observe(e)); }
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
