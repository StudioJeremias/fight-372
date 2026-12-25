// WhatsApp da academia, só números com 55. Vazio: os botões levam ao Instagram.
const ZAP = "5518996066658";
const INSTA = "https://www.instagram.com/fight372/";
const link = t => ZAP ? `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}` : INSTA;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
$$("[data-zap]").forEach(a => { a.href = link(a.dataset.zap); a.target = "_blank"; a.rel = "noopener"; });
if (!ZAP) $("#pedir").textContent = "Falar no Instagram";

// ---------- combo: os alvos acendem 3, depois 3 e 7, depois 3, 7 e 2
const COMBO = [3, 7, 2], parede = $("#parede"), alvos = $$(".alvo"), visor = $$(".visor i"), fala = $("#fala"), comecar = $("#comecar");
let nivel = 0, passo = 0, vez = false, acertou = false, ritmo = 620, rodada = 0;
const espera = ms => new Promise(r => setTimeout(r, ms));
const acende = (n, c = "luz", ms = 260) => { const a = alvos[n - 1]; a.classList.remove("luz", "erro"); void a.offsetWidth; a.classList.add(c); clearTimeout(a.t); a.t = setTimeout(() => a.classList.remove(c), ms); };
const daVez = v => { vez = v; parede.classList.toggle("vez", v); };
async function mostra(texto) {
  const eu = ++rodada; daVez(false); passo = 0; fala.textContent = texto; await espera(750);
  for (const n of COMBO.slice(0, nivel)) { if (eu != rodada) return; acende(n, "luz", ritmo * .6); await espera(ritmo); }
  if (eu != rodada) return; daVez(true); fala.textContent = nivel == 1 ? "Sua vez: um golpe." : `Sua vez: ${nivel == 2 ? "dois" : "três"} golpes.`;
}
function inicia() {
  if (acertou) ritmo = Math.max(260, ritmo - 140);
  nivel = 1; parede.classList.remove("fim"); alvos.forEach(a => a.classList.remove("certo")); visor.forEach(i => { i.textContent = "?"; i.className = ""; });
  comecar.textContent = "Recomeçar"; mostra("Olhe o alvo.");
  if (innerWidth <= 860) parede.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "center" });
}
function golpe(n) {
  if (!vez) return;
  if (n != COMBO[passo]) { acende(n, "erro", 320); mostra("Não foi esse. Olhe de novo."); return; }
  acende(n); visor[passo].textContent = n; visor[passo].className = "ok";
  if (++passo < nivel) return;
  if (nivel < 3) { nivel++; mostra("Boa. Agora com mais um."); return; }
  daVez(false); const eu = ++rodada; acertou = true; fala.textContent = "3, 7, 2. Agora você sabe o número da porta."; comecar.textContent = "De novo, mais rápido";
  setTimeout(() => { if (eu != rodada) return; parede.classList.add("fim"); COMBO.forEach(k => alvos[k - 1].classList.add("certo")); }, 300); pedido();
}
comecar.onclick = inicia;
alvos.forEach((a, i) => a.onclick = () => golpe(i + 1));
parede.addEventListener("keydown", e => { if (e.key >= "1" && e.key <= "9") golpe(+e.key); });

// ---------- pedido pronto
const opcoes = $$("#opcoes button");
function pedido() {
  const t = opcoes.find(b => b.getAttribute("aria-pressed") == "true").textContent, nome = /^(MMA|Muay|Kick)/.test(t) ? t : t[0].toLowerCase() + t.slice(1);
  const m = `Olá! ${acertou ? "Acertei o combo 3, 7, 2 no site da Fight 372" : "Vi o site da Fight 372"} e quero treinar ${nome}. Quais são os horários?`;
  $("#msg").textContent = m; const a = $("#pedir"); a.href = link(m); a.target = "_blank"; a.rel = "noopener";
}
opcoes.forEach(b => b.onclick = () => { opcoes.forEach(x => x.setAttribute("aria-pressed", x == b)); pedido(); }); pedido();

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
