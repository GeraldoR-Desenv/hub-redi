"use strict";
// =====================================================================
//  Excel do Zero — motor da janela simulada do Excel online
//  (o mesmo em todas as cápsulas; cada cápsula acrescenta só o conteúdo)
// =====================================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const COLS = ["A", "B", "C", "D", "E", "F", "G"];
const NLIN = 10; // linhas padrão; um arquivo pode pedir mais com { linhas: N }
const GUIAS = ["Arquivo", "Página Inicial", "Inserir", "Desenhar", "Layout da Página", "Fórmulas", "Dados", "Revisão", "Exibir", "Automatizar", "Ajuda"];

// ---------- arquivo padrão do Módulo 0: "Gastos do mês" ----------
const JAN = { A1: "Categoria", B1: "Valor (R$)", A2: "Aluguel", B2: 1200, A3: "Mercado", B3: 650, A4: "Luz", B4: 140, A5: "Água", B5: 85, A6: "Internet", B6: 100, A7: "Transporte", B7: 220, A8: "Total", B8: "=SOMA(B2:B7)" };
const FEV = { A1: "Categoria", B1: "Valor (R$)", A2: "Aluguel", B2: 1200, A3: "Mercado", B3: 720, A4: "Luz", B4: 155, A5: "Água", B5: 90, A6: "Internet", B6: 100, A7: "Transporte", B7: "=4*45", A8: "Total", B8: "=SOMA(B2:B7)" };
const ARQ_GASTOS = { nome: "Gastos do mês", larguras: { A: 118, B: 96 }, abas: [{ nome: "Janeiro", dados: JAN }, { nome: "Fevereiro", dados: FEV }], grafico: { rot: ["A2", "A7"], val: ["B2", "B7"], titulo: "Gastos de janeiro" } };

// ---------- ícones da Faixa de Opções ----------
const sv = (d, extra = "") => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (d ? '<path d="' + d + '"/>' : "") + extra + "</svg>";
const ICO = {
  desf: sv("M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3"),
  ref: sv("M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3"),
  colar: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2.5" width="6" height="4" rx="1" fill="#fafafa"/></svg>',
  copiar: sv("", '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>'),
  bordas: sv("M4 12h16M12 4v16", '<rect x="4" y="4" width="16" height="16"/>'),
  fill: sv("M6 11l6-6 6 6-6 6z", '<rect x="3" y="19.5" width="18" height="3" fill="#8fbdf0" stroke="none"/>'),
  cor: '<svg viewBox="0 0 24 24" width="17" height="17"><text x="12" y="15" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="Segoe UI,Arial">A</text><rect x="3" y="19.5" width="18" height="3" fill="#d13438"/></svg>',
  esq: sv("M4 6h16M4 10h10M4 14h16M4 18h10"),
  centro: sv("M4 6h16M7 10h10M4 14h16M7 18h10"),
  dir: sv("M4 6h16M10 10h10M4 14h16M10 18h10"),
  quebra: sv("M4 6h16M4 12h13a3 3 0 010 6h-4M13 16l-2 2 2 2M4 18h5"),
};
const RB = (cmd, title, inner, cls = "") => '<button class="rb ' + cls + '" data-cmd="' + cmd + '" title="' + title + '">' + inner + "</button>";
const GRP = (nome, ctl) => '<div class="grp" data-grp="' + nome + '"><div class="ctl">' + ctl + '</div><div class="nm">' + nome + "</div></div>";
const FAIXA =
  GRP("Desfazer", RB("desfazer", "Desfazer (Ctrl+Z)", ICO.desf) + RB("refazer", "Refazer (Ctrl+Y)", ICO.ref)) +
  GRP("Área de Transferência", RB("colar", "Colar (Ctrl+V)", ICO.colar + "<span>Colar</span>", "big") + '<div class="col">' + RB("recortar", "Recortar (Ctrl+X)", "✂") + RB("copiar", "Copiar (Ctrl+C)", ICO.copiar) + "</div>") +
  GRP("Fonte", '<div class="col"><div class="r">' + RB("fonte", "Fonte", "Aptos Narrow <span>▼</span>", "dd w1") + RB("tamanho", "Tamanho da Fonte", "11 <span>▼</span>", "dd") + '</div><div class="r">' + RB("neg", "Negrito (Ctrl+N)", "<b>N</b>") + RB("ita", "Itálico (Ctrl+I)", '<i style="font-family:Georgia,serif">I</i>') + RB("sub", "Sublinhado (Ctrl+S)", "<u>S</u>") + '<span class="sep"></span>' + RB("bordas", "Bordas", ICO.bordas) + RB("fill", "Cor de Preenchimento", ICO.fill) + RB("corfonte", "Cor da Fonte", ICO.cor) + "</div></div>") +
  GRP("Alinhamento", '<div class="col"><div class="r">' + RB("esq", "Alinhar à Esquerda", ICO.esq) + RB("centro", "Centralizar", ICO.centro) + RB("dir", "Alinhar à Direita", ICO.dir) + '</div><div class="r">' + RB("quebra", "Quebrar Texto Automaticamente", ICO.quebra) + "</div></div>") +
  GRP("Número", '<div class="col"><div class="r">' + RB("formato", "Formato de Número", "Geral <span>▼</span>", "dd w2") + '</div><div class="r">' + RB("moeda", "Formato de Número de Contabilidade", "R$") + RB("pct", "Estilo de Porcentagem", "%") + RB("mil", "Separador de Milhares", "000") + "</div></div>") +
  GRP("Edição", RB("autosoma", "AutoSoma (Alt+=)", '<span style="font-size:19px;line-height:1">Σ</span><span>AutoSoma</span>', "big"));
const FORMATOS = ["neg", "ita", "sub", "fill"];
const NOME_CMD = { neg: "Negrito", ita: "Itálico", sub: "Sublinhado", fill: "Cor de Preenchimento" };
const MODULO_CMD = { colar: 2, recortar: 2, copiar: 2, fonte: 3, tamanho: 3, bordas: 3, corfonte: 3, esq: 3, centro: 3, dir: 3, quebra: 3, formato: 3, moeda: 3, pct: 3, mil: 3, autosoma: 4 };
const ZONAS = {
  titulo: ["a <b>barra de título</b>", "Ela mostra o nome do arquivo."],
  guias: ["as <b>guias</b> da Faixa de Opções", "Elas trocam o conjunto de botões que aparece embaixo."],
  botoes: ["os <b>botões</b> da Faixa de Opções", "Eles aplicam comandos, como negrito e cores."],
  "caixa-nome": ["a <b>Caixa de Nome</b>", "Ela mostra o endereço da célula selecionada."],
  fx: ["o botão <b>fx</b>", "Ele serve para inserir funções (vamos usar no Módulo 4)."],
  "barra-formulas": ["a <b>Barra de Fórmulas</b>", "Ela mostra o <b>conteúdo</b> da célula, não o endereço."],
  grade: ["uma <b>célula</b> da grade", ""],
  "cab-col": ["um <b>cabeçalho de coluna</b>", "As letras identificam as colunas."],
  "cab-lin": ["um <b>cabeçalho de linha</b>", "Os números identificam as linhas."],
  abas: ["as <b>abas</b>", "Cada aba guarda uma parte dos dados do arquivo."],
  status: ["a <b>barra de status</b>", "Ela mostra cálculos rápidos da seleção."],
  zoom: ["o <b>zoom</b>", "Ele muda o tamanho na tela, não os dados."],
};

// ---------- utilidades de endereço e número ----------
const partes = (a) => { const m = a.match(/^([A-Z])(\d+)$/); return [COLS.indexOf(m[1]), +m[2]]; };
function limites(a, b) { const [c1, r1] = partes(a), [c2, r2] = partes(b); return { c1: Math.min(c1, c2), c2: Math.max(c1, c2), r1: Math.min(r1, r2), r2: Math.max(r1, r2) }; }
function celulas(a, b) { const L = limites(a, b), out = []; for (let r = L.r1; r <= L.r2; r++) for (let c = L.c1; c <= L.c2; c++) out.push(COLS[c] + r); return out; }
function rotulo(a, b) { const L = limites(a, b); const x = COLS[L.c1] + L.r1, y = COLS[L.c2] + L.r2; return x === y ? x : x + ":" + y; }
const fmtNum = (v) => String(Math.round(v * 1e10) / 1e10).replace(".", ",");
// datas: por dentro o Excel guarda uma data como um número (dias desde 30/12/1899, o "número de série")
function serialDeData(d, m, a) { const t = Date.UTC(a, m - 1, d), dt = new Date(t); if (dt.getUTCFullYear() !== a || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null; return Math.round((t - Date.UTC(1899, 11, 30)) / 864e5); }
function dataDeSerial(n) { const dt = new Date(Date.UTC(1899, 11, 30) + n * 864e5), p = (x) => String(x).padStart(2, "0"); return p(dt.getUTCDate()) + "/" + p(dt.getUTCMonth() + 1) + "/" + dt.getUTCFullYear(); }
function lerData(s) { const m = String(s).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/); if (!m) return null; let a = +m[3]; if (m[3].length === 2) a += a < 30 ? 2000 : 1900; return serialDeData(+m[1], +m[2], a); }
// número com separador de milhar (1.500) ou com R$: o Excel entende como número e mantém a aparência digitada
function lerNumFormatado(s) { s = String(s).trim(); if (!/^(R\$\s?)?-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) && !/^R\$\s?-?\d+(,\d+)?$/.test(s)) return null; return Number(s.replace(/^R\$\s?/, "").replace(/\./g, "").replace(",", ".")); }
function lerNumBR(s) { s = String(s).trim(); if (/^-?\d+(,\d+)?$/.test(s)) return Number(s.replace(",", ".")); if (/^-?\d+\.\d+$/.test(s)) return Number(s); return null; }

// =============== componente: janela do Excel online ===============
class Janela {
  constructor(host, { interativo = false, aoEvento = null, arquivo = ARQ_GASTOS, editaveis = null, msgTravada = "Neste exercício essa célula está protegida." } = {}) {
    this.inter = interativo; this.aoEvento = aoEvento; this.geracao = 0; this.cfg = arquivo; this.arqInicial = arquivo;
    this.editaveis = editaveis; this.msgTravada = msgTravada; this.editando = false; this.grafOn = false;
    this.nlin = arquivo.linhas || NLIN;
    const linhas = Array.from({ length: this.nlin }, (_, i) => '<tr><th data-z="cab-lin" data-r="' + (i + 1) + '">' + (i + 1) + "</th>" + COLS.map((c) => '<td data-z="grade" data-a="' + c + (i + 1) + '"></td>').join("") + "</tr>").join("");
    host.innerHTML =
      '<div class="xo">' +
      '<div class="xo-top" data-z="titulo" data-p="titulo"><span class="app"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>Excel</span><span class="as" data-p="autosave"></span><span class="arq" data-p="arquivo"></span><span class="salvo" data-p="salvo">· Salvo</span><span class="busca">🔍 Pesquisar</span></div>' +
      '<div class="xo-guias" data-z="guias" data-p="guias">' + GUIAS.map((g) => '<button data-guia="' + g + '" class="' + (g === "Página Inicial" ? "on" : "") + '">' + g + "</button>").join("") + "</div>" +
      '<div class="xo-botoes" data-z="botoes" data-p="botoes">' + FAIXA + "</div>" +
      '<div class="xo-fx"><div class="nb" data-z="caixa-nome" data-p="nb" title="Caixa de Nome">A1</div><div class="fxl" data-z="fx" title="Inserir Função">fx</div><div class="fb" data-z="barra-formulas" data-p="fb" title="Barra de Fórmulas"></div></div>' +
      '<div class="xo-grade" data-p="grade"><div class="gin"><table class="g"><colgroup><col data-col="rh">' + COLS.map((c) => '<col data-col="' + c + '">').join("") + '</colgroup><tr><th class="corner" data-z="grade"></th>' + COLS.map((c) => '<th data-z="cab-col" data-c="' + c + '">' + c + "</th>").join("") + "</tr>" + linhas + '</table><div class="selbox"></div><div class="graf" data-p="graf"></div><input class="cellin" aria-label="Digitar na célula" autocomplete="off" spellcheck="false"></div></div>' +
      '<div class="xo-abas" data-z="abas" data-p="abas"><button class="nav" data-nav title="Rolar abas">◀</button><button class="nav" data-nav title="Rolar abas">▶</button><button class="add" data-add title="Nova Planilha">+</button><div class="abas-lista"></div></div>' +
      '<div class="xo-status" data-z="status" data-p="status"><span>Pronto</span><div class="calc" data-p="calc"></div><div class="zoom" data-z="zoom" data-p="zoom"><button data-zoom="-" title="Diminuir zoom">−</button><div class="trilho"><i></i></div><button data-zoom="+" title="Aumentar zoom">+</button><span class="zl">100%</span></div></div>' +
      '<div class="caderno" data-p="caderno"></div><div class="painel" data-p="painel"></div><div class="bloco" data-p="bloco"></div><div class="dlg" data-p="dlg"></div><div class="baixa" data-p="baixa"></div>' +
      '<div class="spot"></div><svg class="cursor" viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.9L20.5 10z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="balao"></div><div class="toast"></div><div class="key"></div>' +
      "</div>";
    this.el = $(".xo", host);
    this.carregarArquivo(arquivo);
    if (interativo) this.ligar();
    if (window.ResizeObserver) new ResizeObserver(() => { this.posSel(); this.desenhaGrafico(); }).observe(this.el);
  }
  // ----- estado -----
  carregarArquivo(cfg) {
    this.cfg = cfg;
    $(".arq", this.el).textContent = cfg.nome;
    this.reset();
  }
  cancelarAnimacoes() { this.geracao++; } // qualquer animação em andamento para no próximo w()
  reset() {
    this.folhas = {};
    this.cfg.abas.forEach((a) => {
      const raw = { ...a.dados }, fmt = JSON.parse(JSON.stringify(a.fmt || {}));
      Object.entries(raw).forEach(([k, v]) => { const d = typeof v === "string" ? lerData(v) : null; if (d !== null) { raw[k] = d; fmt[k] = { ...(fmt[k] || {}), data: true }; } });
      this.folhas[a.nome] = { raw, fmt };
    });
    this.hist = []; this.refazerPilha = []; this.extras = [];
    this.ordem = this.cfg.abas.map((a) => a.nome);
    this.contPlanilha = this.cfg.proxPlanilha || this.ordem.length + 1;
    this.ativa = this.cfg.abas[0].nome; this.renderAbas(); this.zoom = 100; this.sel = { a: "A1", b: "A1" };
    this.editando = false; this.grafOn = false; $(".cellin", this.el).classList.remove("ed");
    $(".graf", this.el).classList.remove("on", "cresce");
    $(".caderno", this.el).classList.remove("on");
    this.fecharPainel(); this.fecharMenu(); this.fecharBloco(); this.dialogo(null);
    this.baixados = []; $(".baixa", this.el).classList.remove("on");
    this.setModo(this.cfg.modo || "online", this.cfg.nome, false);
    this.spot(null); this.balao(null); this.limparDestaque(); $(".key", this.el).classList.remove("on");
    $(".xo-grade", this.el).scrollTop = 0;
    this.render();
  }
  f() { return this.folhas[this.ativa]; }
  // ----- abas: criar, renomear, validar -----
  renderAbas() { $(".abas-lista", this.el).innerHTML = this.ordem.map((n) => '<div class="tabx" data-aba="' + n.replace(/"/g, "&quot;") + '">' + n.replace(/</g, "&lt;") + "</div>").join(""); }
  tab(nome) { return $$(".tabx", this.el).find((t) => t.dataset.aba === nome); }
  novaAba() {
    if (this.ordem.length >= 6) { this.toast("Para manter a tela simples, aqui o arquivo pode ter no máximo 6 abas."); return null; }
    let nome; do { nome = "Planilha" + this.contPlanilha++; } while (this.folhas[nome]);
    this.folhas[nome] = { raw: {}, fmt: {} };
    this.ordem.splice(this.ordem.indexOf(this.ativa) + 1, 0, nome);
    this.renderAbas(); this.trocarAba(nome);
    return nome;
  }
  validarNome(novo, antigo) {
    const n = novo.trim();
    if (n === "") return "O nome da aba não pode ficar em branco.";
    if (n.length > 31) return "O nome da aba pode ter no máximo <b>31 caracteres</b> (o seu tem " + n.length + ").";
    const proib = n.match(/[\\\/?*\[\]:]/);
    if (proib) return "O Excel não aceita o símbolo <b>" + proib[0] + "</b> em nome de aba. Proibidos: <b>/ \\ ? * [ ] :</b>";
    if (/^'|'$/.test(n)) return "O nome da aba não pode começar nem terminar com apóstrofo (').";
    if (n.toLowerCase() !== antigo.toLowerCase() && this.ordem.some((o) => o.toLowerCase() === n.toLowerCase())) return "Já existe uma aba chamada <b>" + n + "</b> neste arquivo. Cada aba precisa de um nome diferente.";
    return null;
  }
  renomear(antigo, novo) {
    const erro = this.validarNome(novo, antigo); if (erro) return erro;
    const n = novo.trim(); if (n === antigo) return null;
    this.folhas[n] = this.folhas[antigo]; delete this.folhas[antigo];
    this.ordem[this.ordem.indexOf(antigo)] = n;
    if (this.ativa === antigo) this.ativa = n;
    this.renderAbas(); this.render(); return null;
  }
  abrirEdicaoAba(nome, aoTerminar) {
    const t = this.tab(nome); if (!t) return null;
    t.innerHTML = '<input class="tabin" value="' + nome.replace(/"/g, "&quot;") + '" maxlength="40" spellcheck="false">';
    const inp = $(".tabin", t); let feito = false;
    const fim = (confirmar) => {
      if (feito) return; feito = true;
      const novo = inp.value;
      if (!confirmar) { this.renderAbas(); this.render(); return; }
      const erro = this.renomear(nome, novo);
      if (erro) { this.renderAbas(); this.render(); this.toast(erro, "bad", 4200); }
      aoTerminar && aoTerminar(erro, novo.trim());
    };
    inp.addEventListener("keydown", (ev) => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); fim(true); } if (ev.key === "Escape") fim(false); });
    inp.addEventListener("blur", () => fim(true));
    inp.addEventListener("pointerdown", (ev) => ev.stopPropagation());
    inp.focus(); inp.select();
    return inp;
  }
  // menu do botão direito na aba
  abrirMenu(nome, x, y) {
    this.fecharMenu();
    const m = document.createElement("div"); m.className = "menu";
    m.innerHTML = ["Inserir", "Excluir", "Renomear", "Mover ou Copiar", "Cor da Guia", "Ocultar"].map((o) => '<button data-op="' + o + '">' + o + "</button>").join("");
    this.el.appendChild(m);
    const b = this.el.getBoundingClientRect();
    m.style.left = Math.min(x - b.left, b.width - 170) + "px"; m.style.top = Math.max(4, y - b.top - m.offsetHeight) + "px";
    m.addEventListener("pointerdown", (ev) => ev.stopPropagation());
    m.addEventListener("click", (ev) => {
      const op = ev.target.closest("[data-op]"); if (!op) return; ev.stopPropagation(); this.fecharMenu();
      if (op.dataset.op === "Renomear") this.iniciarRenomear(nome);
      else if (op.dataset.op === "Inserir") { const n = this.novaAba(); if (n) this.emit({ tipo: "nova-aba", nome: n }); }
      else this.toast("<b>" + op.dataset.op + "</b>: vamos ver no <b>Módulo 2</b>, junto com mover, colorir e duplicar abas.");
    });
  }
  fecharMenu() { $$(".menu", this.el).forEach((m) => m.remove()); }
  iniciarRenomear(nome) {
    if (this.ativa !== nome) this.trocarAba(nome);
    this.abrirEdicaoAba(nome, (erro, novo) => { if (erro) this.emit({ tipo: "renomear-erro", de: nome, tentativa: novo, msg: erro }); else if (novo !== nome) this.emit({ tipo: "renomear", de: nome, para: novo }); });
  }
  // ----- painel "Novo" com modelos -----
  abrirPainel(html) { const p = $(".painel", this.el); p.innerHTML = html; p.style.top = $(".xo-guias", this.el).offsetTop + "px"; p.classList.add("on"); }
  fecharPainel() { $(".painel", this.el).classList.remove("on"); }
  td(a) { return $('td[data-a="' + a + '"]', this.el); }
  valor(a) {
    const r = this.f().raw[a];
    if (r === undefined || r === "") return "";
    if (typeof r === "number") return r;
    if (r.startsWith("=")) return this.calc(r.slice(1).toUpperCase());
    if (r.startsWith("'")) return r.slice(1); // apóstrofo: "guarde como texto"
    return r;
  }
  // o que aparece na célula
  mostrar(a) { const v = this.valor(a), k = this.f().fmt[a] || {}; if (v === "") return ""; if (typeof v === "number") return k.data ? dataDeSerial(v) : k.vis ? k.vis : fmtNum(v); return v; }
  // o que aparece na Barra de Fórmulas (e ao editar com F2)
  textoBarra(a) { const r = this.f().raw[a], k = this.f().fmt[a] || {}; if (r === undefined) return ""; if (typeof r === "number") return k.data ? dataDeSerial(r) : fmtNum(r); return r; }
  num(t) { if (/^[A-Z]\d+$/.test(t)) { const v = this.valor(t); return typeof v === "number" ? v : 0; } return Number(t.replace(",", ".")); }
  calc(s) { // mini motor: SOMA(intervalo) e uma conta simples entre dois termos
    let m = s.match(/^SOMA\(([A-Z]\d+):([A-Z]\d+)\)$/);
    if (m) return celulas(m[1], m[2]).reduce((t, a) => { const v = this.valor(a); return t + (typeof v === "number" ? v : 0); }, 0);
    m = s.match(/^([A-Z]\d+|\d+(?:,\d+)?)([+\-*\/])([A-Z]\d+|\d+(?:,\d+)?)$/);
    if (m) { const x = this.num(m[1]), y = this.num(m[3]); return m[2] === "+" ? x + y : m[2] === "-" ? x - y : m[2] === "*" ? x * y : y === 0 ? "#DIV/0!" : x / y; }
    return "#NOME?";
  }
  intervalos() { return [...this.extras, this.sel]; }
  celulasSel() { const s = new Set(); this.intervalos().forEach((r) => celulas(r.a, r.b).forEach((c) => s.add(c))); return [...s]; }
  rotuloSel() { return this.intervalos().map((r) => rotulo(r.a, r.b)).join(";"); }
  // manter = true: não apaga as outras áreas (Ctrl e Shift)
  setSel(a, b = a, manter = false) { if (!manter) this.extras = []; this.sel = { a, b }; this.render(); const L = limites(a, b); if (!(L.r1 === 1 && L.r2 === this.nlin)) this.mostrarCelula(b); } // coluna inteira não rola
  adicionarSel(a, b = a) { this.extras.push({ ...this.sel }); this.setSel(a, b, true); } // Ctrl+clique
  emitSel(extra = {}) { this.emit({ tipo: "sel", ...this.sel, extras: this.extras.map((r) => ({ ...r })), rot: this.rotuloSel(), ...extra }); }
  // ----- navegação pelo teclado -----
  cheia(c, r) { return c >= 0 && c < COLS.length && r >= 1 && r <= this.nlin && this.valor(COLS[c] + r) !== ""; }
  salto(a, dc, dr) { // Ctrl+seta: pula até a borda do bloco de dados
    const [c, r] = partes(a), dentro = (c, r) => c >= 0 && c < COLS.length && r >= 1 && r <= this.nlin;
    let nc = c + dc, nr = r + dr;
    if (!dentro(nc, nr)) return a;
    if (this.cheia(c, r) && this.cheia(nc, nr)) { while (this.cheia(nc + dc, nr + dr)) { nc += dc; nr += dr; } return COLS[nc] + nr; }
    while (!this.cheia(nc, nr) && dentro(nc + dc, nr + dr)) { nc += dc; nr += dr; }
    return COLS[nc] + nr;
  }
  ultimaUsada() { let mc = 0, mr = 1; Object.keys(this.f().raw).forEach((k) => { if (this.valor(k) === "") return; const [c, r] = partes(k); mc = Math.max(mc, c); mr = Math.max(mr, r); }); return COLS[mc] + mr; }
  regiaoAtual(a) { // a "tabela" em volta da célula: o que Ctrl+A pega primeiro
    const [c, r] = partes(a), L = { c1: c, c2: c, r1: r, r2: r };
    const tem = (c1, c2, r1, r2) => { for (let rr = r1; rr <= r2; rr++) for (let cc = c1; cc <= c2; cc++) if (this.cheia(cc, rr)) return true; return false; };
    let mudou = true;
    while (mudou) {
      mudou = false;
      if (L.r1 > 1 && tem(L.c1 - 1, L.c2 + 1, L.r1 - 1, L.r1 - 1)) { L.r1--; mudou = true; }
      if (L.r2 < this.nlin && tem(L.c1 - 1, L.c2 + 1, L.r2 + 1, L.r2 + 1)) { L.r2++; mudou = true; }
      if (L.c1 > 0 && tem(L.c1 - 1, L.c1 - 1, L.r1 - 1, L.r2 + 1)) { L.c1--; mudou = true; }
      if (L.c2 < COLS.length - 1 && tem(L.c2 + 1, L.c2 + 1, L.r1 - 1, L.r2 + 1)) { L.c2++; mudou = true; }
    }
    return L;
  }
  selecionarTudo() { // 1º Ctrl+A: a tabela; 2º Ctrl+A (ou fora de uma tabela): a planilha inteira
    const L = this.regiaoAtual(this.sel.a), a = COLS[L.c1] + L.r1, b = COLS[L.c2] + L.r2, atual = rotulo(this.sel.a, this.sel.b);
    const trivial = a === b && !this.cheia(L.c1, L.r1);
    if (!trivial && atual !== rotulo(a, b)) this.setSel(a, b);
    else this.setSel("A1", COLS[COLS.length - 1] + this.nlin);
  }
  // executa uma tecla de atalho (usado pelo teclado de verdade e pelas animações)
  acaoTecla(key, ctrl, shift) {
    if (key.startsWith("Arrow") || key === "Home") this.colTab = null;
    const k = key.length === 1 ? key.toLowerCase() : key, combo = (ctrl ? "Ctrl+" : "") + (shift ? "Shift+" : "") + (k.length === 1 ? k.toUpperCase() : k);
    const SETAS = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0] };
    if (SETAS[k]) {
      const [dc, dr] = SETAS[k];
      if (shift) { const [c, r] = partes(this.sel.b), alvo = ctrl ? this.salto(this.sel.b, dc, dr) : COLS[Math.max(0, Math.min(COLS.length - 1, c + dc))] + Math.max(1, Math.min(this.nlin, r + dr)); this.setSel(this.sel.a, alvo); }
      else if (ctrl) this.setSel(this.salto(this.sel.a, dc, dr));
      else { const [c, r] = partes(this.sel.a); this.setSel(COLS[Math.max(0, Math.min(COLS.length - 1, c + dc))] + Math.max(1, Math.min(this.nlin, r + dr))); }
      if (ctrl) { const [c, r] = partes(this.sel.b); if (!this.cheia(c, r) && ((dr === 1 && r === this.nlin) || (dc === 1 && c === COLS.length - 1))) this.toast("Fim da grade de treino. No Excel de verdade você iria até a " + (dr ? "linha <b>1.048.576</b>" : "coluna <b>XFD</b>") + "!"); }
      this.emitSel({ combo }); return true;
    }
    if (ctrl && k === "Home") { this.setSel("A1"); this.emitSel({ combo }); return true; }
    if (ctrl && k === "End") { this.setSel(this.ultimaUsada()); this.emitSel({ combo }); return true; }
    if (k === "Home") { this.setSel("A" + partes(this.sel.a)[1]); this.emitSel({ combo }); return true; }
    if (ctrl && k === "a") { this.selecionarTudo(); this.emitSel({ combo }); return true; }
    if (ctrl && k === "z") { const ok = this.desfazer(); this.emit({ tipo: "desfazer", ok, combo }); return true; }
    if (ctrl && k === "y") { const ok = this.refazer(); this.emit({ tipo: "refazer", ok, combo }); return true; }
    if (k === "F2") { this.editarCelula(); return true; }
    if (k === "Delete") { this.apagarSel(); return true; }
    if (k === "Backspace") { this.limparEEditar(); return true; }
    return false;
  }
  // ----- editar o que já existe -----
  editarCelula() { // F2 ou dois cliques: o cursor entra na célula sem apagar o conteúdo
    const a = this.sel.a;
    if (!this.podeEditar(a)) { this.toast(this.msgTravada); this.emit({ tipo: "travada", a }); return; }
    const inp = $(".cellin", this.el), txt = this.textoBarra(a);
    this.editando = true; this.modoF2 = true; inp.value = txt; inp.classList.add("ed");
    const t = this.td(a); t.classList.add("edit"); t.textContent = txt;
    inp.focus({ preventScroll: true }); inp.setSelectionRange(txt.length, txt.length);
    this.emit({ tipo: "f2", a });
  }
  limparEEditar() { // Backspace: limpa a célula e já entra para digitar
    const a = this.sel.a;
    if (!this.podeEditar(a)) { this.toast(this.msgTravada); this.emit({ tipo: "travada", a }); return; }
    this.editando = true; this.modoF2 = false; $(".cellin", this.el).value = ""; $(".cellin", this.el).classList.add("ed");
    const t = this.td(a); t.classList.add("edit"); t.textContent = ""; $(".fb", this.el).textContent = "";
  }
  apagarSel() { // Delete: apaga o conteúdo de tudo o que está selecionado (a formatação fica)
    const cs = this.celulasSel();
    if (cs.some((a) => !this.podeEditar(a))) { this.toast(this.msgTravada); this.emit({ tipo: "travada", a: this.sel.a }); return; }
    const f = this.f(), tinha = cs.filter((a) => f.raw[a] !== undefined);
    if (tinha.length) { this.guardar(); tinha.forEach((a) => delete f.raw[a]); this.render(); this.indicarSalvando(); }
    this.emit({ tipo: "apagar", cells: cs, apagadas: tinha, rot: this.rotuloSel() });
  }
  // ----- histórico: Ctrl+Z / Ctrl+Y -----
  foto(aba = this.ativa) { const f = this.folhas[aba]; return { aba, raw: JSON.parse(JSON.stringify(f.raw)), fmt: JSON.parse(JSON.stringify(f.fmt)), sel: { ...this.sel } }; }
  guardar() { this.hist.push(this.foto()); if (this.hist.length > 60) this.hist.shift(); this.refazerPilha = []; this.atualizarDesfazer(); }
  restaurar(ft) { const f = this.folhas[ft.aba]; if (!f) return; f.raw = ft.raw; f.fmt = ft.fmt; this.ativa = ft.aba; this.extras = []; this.sel = ft.sel; this.render(); this.mostrarCelula(this.sel.a); this.indicarSalvando(); }
  desfazer() { if (this.editando) this.cancelarEdicao(); const ft = this.hist.pop(); if (!ft) { this.toast("Não há nada para desfazer."); return false; } this.refazerPilha.push(this.foto(ft.aba)); this.restaurar(ft); this.atualizarDesfazer(); return true; }
  refazer() { const ft = this.refazerPilha.pop(); if (!ft) { this.toast("Não há nada para refazer."); return false; } this.hist.push(this.foto(ft.aba)); this.restaurar(ft); this.atualizarDesfazer(); return true; }
  atualizarDesfazer() { const d = $('[data-cmd="desfazer"]', this.el), r = $('[data-cmd="refazer"]', this.el); if (d) d.classList.toggle("off", !this.hist.length); if (r) r.classList.toggle("off", !this.refazerPilha.length); }
  // grava o que foi digitado, interpretando como o Excel: data, número ou texto
  gravarTexto(a, v) {
    const f = this.f(), antes = JSON.stringify([f.raw[a], f.fmt[a] || {}]);
    const k = { ...(f.fmt[a] || {}) }; delete k.data; delete k.vis;
    let raw;
    if (v === "") raw = undefined;
    else if (v.startsWith("=") || v.startsWith("'")) raw = v;
    else {
      const d = lerData(v), m = lerNumFormatado(v), n = lerNumBR(v);
      if (d !== null) { raw = d; k.data = true; } else if (m !== null) { raw = m; k.vis = v; } else if (n !== null) raw = n; else raw = v;
    }
    if (antes !== JSON.stringify([raw, k])) this.guardar();
    if (raw === undefined) delete f.raw[a]; else f.raw[a] = raw;
    if (Object.keys(k).length) f.fmt[a] = k; else delete f.fmt[a];
    this.render(); this.indicarSalvando();
  }
  mostrarCelula(a) { // rola a grade para a célula ficar à vista (como o Excel faz)
    const g = $(".xo-grade", this.el), t = this.td(a); if (!g || !t) return;
    const topo = t.offsetTop - 24, base = t.offsetTop + t.offsetHeight - g.clientHeight + 4;
    if (topo < g.scrollTop) g.scrollTop = Math.max(0, topo); else if (base > g.scrollTop) g.scrollTop = base;
  }
  // ----- Caixa de Nome como "GPS": digitar um endereço e ir até ele -----
  interpretarEndereco(txt) {
    const t = String(txt).trim().toUpperCase().replace(/\s+/g, "");
    if (/^\d+[A-Z]+$/.test(t)) return { erro: "No endereço vem <b>primeiro a letra</b> (coluna) e depois o número (linha): <b>" + t.replace(/^(\d+)([A-Z]+)$/, "$2$1") + "</b>, e não " + t + "." };
    const m = t.match(/^([A-Z]+)(\d+)$/);
    if (!m) return { erro: "<b>" + (t || "(vazio)") + "</b> não é um endereço. Um endereço é letra + número, como <b>C5</b>." };
    if (!COLS.includes(m[1]) || +m[2] < 1 || +m[2] > this.nlin) return { erro: "Nesta tela de treino a grade vai de A1 até <b>" + COLS[COLS.length - 1] + this.nlin + "</b>. No Excel de verdade ela vai até XFD1048576!" };
    return { a: m[1] + m[2] };
  }
  irPara(txt) { const r = this.interpretarEndereco(txt); if (r.a) this.setSel(r.a); return r; }
  abrirCaixaNome() {
    const nb = $(".nb", this.el); if ($("input", nb)) return;
    nb.innerHTML = '<input class="nbin" value="' + this.sel.a + '" spellcheck="false" autocomplete="off" aria-label="Caixa de Nome: digite um endereço">';
    const inp = $("input", nb); let feito = false;
    const fim = (ir) => {
      if (feito) return; feito = true; const txt = inp.value; nb.textContent = this.sel.a;
      if (!ir) return;
      const r = this.irPara(txt);
      if (r.erro) { this.toast(r.erro, "bad", 4200); this.emit({ tipo: "irpara-erro", texto: txt, msg: r.erro }); }
      else { this.emit({ tipo: "irpara", a: r.a, texto: txt }); this.focarEntrada(); }
    };
    inp.addEventListener("keydown", (ev) => { ev.stopPropagation(); if (ev.key === "Enter") { ev.preventDefault(); fim(true); } if (ev.key === "Escape") fim(false); });
    inp.addEventListener("blur", () => fim(false));
    inp.addEventListener("pointerdown", (ev) => ev.stopPropagation());
    inp.addEventListener("mouseup", (ev) => ev.preventDefault(), { once: true }); // o clique que abriu não desfaz a seleção do texto
    inp.focus(); inp.select();
  }
  trocarAba(nome) { this.ativa = nome; this.sel = { a: "A1", b: "A1" }; this.extras = []; this.render(); }
  setZoom(z) { this.zoom = Math.max(50, Math.min(200, z)); this.render(); }
  setValor(a, v) { this.guardar(); this.f().raw[a] = v; this.render(); this.indicarSalvando(); }
  // ----- salvar: Excel online (automático) x Excel instalado -----
  setModo(modo, nome, autosave = false) {
    this.modo = modo; this.autosave = autosave; this.nomeArq = nome; clearTimeout(this._ts);
    $(".arq", this.el).textContent = modo === "desktop" ? nome + " - Excel" : nome;
    $(".as", this.el).innerHTML = modo === "desktop" ? 'AutoSalvamento <i class="sw' + (autosave ? " on" : "") + '"></i> ' + (autosave ? "Ativado" : "Desativado") : "";
    $(".salvo", this.el).textContent = modo === "desktop" ? (autosave ? "· Salvo no OneDrive" : "") : "· Salvo";
    $(".busca", this.el).style.visibility = modo === "desktop" ? "hidden" : "";
  }
  indicarSalvando() {
    const s = $(".salvo", this.el);
    if (this.modo === "desktop" && !this.autosave) { s.textContent = "· Não salvo"; return; }
    s.textContent = "· Salvando…"; clearTimeout(this._ts);
    this._ts = setTimeout(() => (s.textContent = this.modo === "desktop" ? "· Salvo no OneDrive" : "· Salvo"), 1100);
  }
  // ----- menu Arquivo (tela cheia, como no Excel online) -----
  abrirArquivo(secao = "Início") {
    const SECOES = ["Início", "Novo", "Abrir", "Informações", "Salvar como", "Imprimir", "Compartilhar", "Exportar"];
    const recentes = (this.cfg.recentes || [[this.cfg.nome + ".xlsx", "OneDrive › Documentos"], ["Cadastro de vendedores.xlsx", "OneDrive › Documentos"], ["Controle de estoque.xlsx", "OneDrive › Loja"]]);
    const op = (acao, tit, desc, ico) => '<button class="bk-op" data-bk-acao="' + acao + '"><span class="bk-ico">' + ico + '</span><span><b>' + tit + "</b><small>" + desc + "</small></span></button>";
    let corpo;
    if (secao === "Início" || secao === "Abrir") corpo = "<h4>" + (secao === "Início" ? "Recentes" : "Abrir") + '</h4><div class="bk-lista">' + recentes.map(([n, l]) => '<div class="bk-arq" data-bk-abrir="' + n + '"><span class="bk-x">' + (n.split(".").pop().toUpperCase()) + "</span><span><b>" + n + "</b><small>" + l + "</small></span></div>").join("") + "</div>";
    else if (secao === "Salvar como") corpo = "<h4>Salvar como</h4>" + op("salvar-online", "Salvar como", "Salvar uma cópia online (no OneDrive)", "💾") + op("renomear-arq", "Renomear", "Renomear esta pasta de trabalho", "✏️") + op("copia", "Baixar uma Cópia", "Baixar uma cópia no seu computador (.xlsx)", "⬇️") + op("ods", "Baixar como ODS", "Baixar uma cópia como arquivo ODS", "⬇️");
    else if (secao === "Exportar") corpo = "<h4>Exportar</h4>" + op("csv", "Baixar esta planilha como CSV (.csv)", "Só os dados da aba aberta, como texto", "📄") + op("pdf", "Baixar como PDF", "Para ler ou imprimir, sem editar", "📕");
    else corpo = "<h4>" + secao + '</h4><p class="bk-vazio">Esta parte do menu Arquivo aparece em outros módulos do curso.</p>';
    const p = $(".painel", this.el);
    p.innerHTML = '<div class="bk"><nav><button class="bk-volta" data-bk-voltar title="Voltar à planilha">←</button>' + SECOES.map((s) => '<button data-bk-sec="' + s + '" class="' + (s === secao ? "on" : "") + '">' + s + "</button>").join("") + '</nav><div class="bk-corpo">' + corpo + "</div></div>";
    p.style.top = $(".xo-guias", this.el).offsetTop + "px"; p.classList.add("on", "arq");
    this.secaoArq = secao;
  }
  fecharArquivo() { const p = $(".painel", this.el); p.classList.remove("on", "arq"); this.secaoArq = null; }
  nomeDownload(acao) { const base = this.nomeArq.replace(/\.xlsx$/, ""); return acao === "csv" ? base + " - " + this.ativa + ".csv" : base + (acao === "pdf" ? ".pdf" : acao === "ods" ? ".ods" : ".xlsx"); }
  baixar(acao) {
    const nome = this.nomeDownload(acao);
    this.baixados.push({ acao, nome, aba: this.ativa });
    const b = $(".baixa", this.el);
    b.innerHTML = '<span class="bx-ico">' + nome.split(".").pop().toUpperCase() + "</span><span><b>" + nome + "</b><small>Download concluído · pasta Downloads</small></span>";
    b.classList.remove("on"); void b.offsetWidth; b.classList.add("on");
    return nome;
  }
  acaoArquivo(acao) {
    if (["copia", "csv", "pdf", "ods"].includes(acao)) {
      this.fecharArquivo(); const nome = this.baixar(acao);
      if (acao === "csv") this.mostrarCSV();
      this.emit({ tipo: "arquivo", acao, nome, aba: this.ativa });
    } else if (acao === "salvar-online") { this.toast("<b>Salvar como</b> cria uma cópia com outro nome no OneDrive. Aqui no curso, o arquivo original já está salvo."); this.emit({ tipo: "arquivo", acao }); }
    else if (acao === "renomear-arq") { this.toast("Para renomear o arquivo, também dá para clicar no <b>nome dele</b>, lá no alto da tela."); this.emit({ tipo: "arquivo", acao }); }
  }
  // texto do CSV da aba aberta: valores (não fórmulas), separados por ponto e vírgula
  textoCSV() {
    let ultL = 0, ultC = 0;
    Object.keys(this.f().raw).forEach((a) => { const [c, r] = partes(a); ultL = Math.max(ultL, r); ultC = Math.max(ultC, c); });
    const linhas = [];
    for (let r = 1; r <= ultL; r++) { const l = []; for (let c = 0; c <= ultC; c++) { const v = this.valor(COLS[c] + r); l.push(typeof v === "number" ? this.mostrar(COLS[c] + r) : v); } linhas.push(l.join(";")); }
    return linhas.join("\n");
  }
  mostrarCSV() {
    const b = $(".bloco", this.el), nome = this.nomeDownload("csv");
    b.innerHTML = '<div class="bl-top"><span>' + nome + ' — Bloco de Notas</span><button data-bl-fechar title="Fechar">✕</button></div><pre></pre>';
    $("pre", b).textContent = this.textoCSV();
    b.classList.add("on");
  }
  fecharBloco() { $(".bloco", this.el).classList.remove("on"); }
  dialogo(html) { const d = $(".dlg", this.el); if (!html) { d.classList.remove("on"); return; } d.innerHTML = html; d.classList.add("on"); }
  aplicar(cmd) {
    if (!FORMATOS.includes(cmd)) return false;
    this.guardar();
    const f = this.f(), cs = this.celulasSel(), todos = cs.every((a) => f.fmt[a] && f.fmt[a][cmd]);
    cs.forEach((a) => { f.fmt[a] = f.fmt[a] || {}; f.fmt[a][cmd] = !todos; });
    this.render(); return true;
  }
  podeEditar(a) { return this.editaveis === "todas" || (Array.isArray(this.editaveis) && this.editaveis.includes(a)); }
  // ----- desenho -----
  render() {
    const f = this.f(), z = this.zoom / 100, larg = this.cfg.larguras || {};
    this.el.style.setProperty("--z", z);
    $$("col", this.el).forEach((c) => (c.style.width = (c.dataset.col === "rh" ? 36 : larg[c.dataset.col] || 72) * z + "px"));
    $$(".g td", this.el).forEach((td) => {
      const a = td.dataset.a, v = this.valor(a), k = f.fmt[a] || {}, r = f.raw[a];
      td.textContent = this.mostrar(a);
      td.className = [typeof v === "number" ? "num" : "", typeof r === "string" && /^'\d+$/.test(r) ? "txtnum" : "", k.neg ? "neg" : "", k.ita ? "ita" : "", k.sub ? "sub" : "", k.fill ? "fill" : "", td.classList.contains("guia") ? "guia" : ""].join(" ").trim();
    });
    const cs = this.celulasSel(), LL = this.intervalos().map((r) => limites(r.a, r.b));
    cs.forEach((a) => { if (a !== this.sel.a) this.td(a).classList.add("insel"); });
    $$(".g th[data-c]", this.el).forEach((th) => { const i = COLS.indexOf(th.dataset.c); th.classList.toggle("on", LL.some((L) => i >= L.c1 && i <= L.c2)); });
    $$(".g th[data-r]", this.el).forEach((th) => { const r = +th.dataset.r; th.classList.toggle("on", LL.some((L) => r >= L.r1 && r <= L.r2)); });
    $(".nb", this.el).textContent = this.sel.a;
    $(".fb", this.el).textContent = this.textoBarra(this.sel.a);
    $$(".tabx", this.el).forEach((t) => t.classList.toggle("on", t.dataset.aba === this.ativa));
    const vals = cs.map((a) => this.valor(a)).filter((v) => v !== ""), nums = vals.filter((v) => typeof v === "number");
    let st = "";
    if (cs.length > 1 && vals.length >= 2) {
      if (nums.length) { const s = nums.reduce((t, v) => t + v, 0); st = "<span>Média: " + fmtNum(Math.round((s / nums.length) * 100) / 100) + "</span><span>Contagem: " + vals.length + "</span><span>Soma: " + fmtNum(s) + "</span>"; }
      else st = "<span>Contagem: " + vals.length + "</span>";
    }
    $(".calc", this.el).innerHTML = st;
    $(".zl", this.el).textContent = this.zoom + "%";
    $(".trilho i", this.el).style.left = Math.max(0, Math.min(76, ((this.zoom - 50) / 150) * 76)) + "px";
    const k = f.fmt[this.sel.a] || {};
    FORMATOS.forEach((c) => { if (c !== "fill") $('[data-cmd="' + c + '"]', this.el).classList.toggle("on", !!k[c]); });
    this.atualizarDesfazer(); this.posSel(); this.desenhaGrafico();
  }
  posSel() {
    const L = limites(this.sel.a, this.sel.b), tl = this.td(COLS[L.c1] + L.r1), br = this.td(COLS[L.c2] + L.r2), box = $(".selbox", this.el);
    if (!tl || !br) return;
    box.style.left = tl.offsetLeft - 1 + "px"; box.style.top = tl.offsetTop - 1 + "px";
    box.style.width = br.offsetLeft + br.offsetWidth - tl.offsetLeft + 1 + "px"; box.style.height = br.offsetTop + br.offsetHeight - tl.offsetTop + 1 + "px";
    const inp = $(".cellin", this.el), a = this.td(this.sel.a);
    inp.style.left = a.offsetLeft + "px"; inp.style.top = a.offsetTop + "px"; inp.style.width = a.offsetWidth + "px"; inp.style.height = a.offsetHeight + "px";
  }
  flash(a) { const t = this.td(a); t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash"); }
  flashFormulas() { Object.entries(this.f().raw).forEach(([a, r]) => { if (typeof r === "string" && r.startsWith("=")) this.flash(a); }); }
  // ----- gráfico de barras (aparece sobre as colunas D a G) -----
  grafico(on) { const g = $(".graf", this.el); this.grafOn = on; g.classList.remove("cresce"); if (on) { void g.offsetWidth; g.classList.add("cresce"); } this.desenhaGrafico(); }
  desenhaGrafico() {
    const g = $(".graf", this.el), G = this.cfg.grafico;
    if (!this.grafOn || !G) { g.classList.remove("on"); return; }
    const d1 = this.td("D1"), g8 = this.td("G" + Math.min(8, this.nlin));
    const left = d1.offsetLeft + 10, top = d1.offsetTop + 4, w = g8.offsetLeft + g8.offsetWidth - left - 8, h = g8.offsetTop + g8.offsetHeight - top - 4;
    Object.assign(g.style, { left: left + "px", top: top + "px", width: w + "px", height: h + "px" });
    const rot = celulas(G.rot[0], G.rot[1]).map((a) => String(this.valor(a))), val = celulas(G.val[0], G.val[1]).map((a) => { const v = this.valor(a); return typeof v === "number" ? v : 0; });
    const max = Math.max(...val, 1), n = val.length, pad = 10, topo = 26, base = h - 34, bw = (w - pad * 2) / n;
    let s = '<svg width="' + w + '" height="' + h + '" font-family="Segoe UI,Inter,sans-serif"><text x="' + w / 2 + '" y="17" text-anchor="middle" font-size="12" font-weight="600" fill="#333">' + G.titulo + "</text>";
    val.forEach((v, i) => {
      const bh = ((base - topo) * v) / max, x = pad + i * bw + bw * 0.18, y = base - bh;
      s += '<rect class="bar" x="' + x + '" y="' + y + '" width="' + bw * 0.64 + '" height="' + bh + '" fill="#4472c4" rx="1"/>';
      s += '<text x="' + (x + bw * 0.32) + '" y="' + (y - 3) + '" text-anchor="middle" font-size="10" fill="#444">' + fmtNum(v) + "</text>";
      s += '<text x="' + (x + bw * 0.32) + '" y="' + (base + 13) + '" text-anchor="middle" font-size="9.5" fill="#555">' + rot[i].slice(0, 10) + "</text>";
    });
    s += '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + base + '" y2="' + base + '" stroke="#bbb"/></svg>';
    g.innerHTML = s; g.classList.add("on");
  }
  // ----- interação real (modo exercício) -----
  emit(ev) { this.aoEvento && this.aoEvento(ev, this); }
  focarEntrada() { if (!this.editaveis) return; const inp = $(".cellin", this.el); if (!this.editando) inp.value = ""; this.posSel(); inp.focus({ preventScroll: true }); }
  commitEdicao() {
    if (!this.editando) return;
    const inp = $(".cellin", this.el), a = this.sel.a, v = inp.value.trim(), f2 = this.modoF2;
    this.editando = false; this.modoF2 = false; inp.value = ""; inp.classList.remove("ed");
    this.gravarTexto(a, v); this.flashFormulas();
    this.emit({ tipo: "edit", a, raw: this.f().raw[a], texto: v, f2, aba: this.ativa });
  }
  cancelarEdicao() { if (!this.editando) return; this.editando = false; this.modoF2 = false; $(".cellin", this.el).value = ""; $(".cellin", this.el).classList.remove("ed"); this.render(); this.emit({ tipo: "cancelar", a: this.sel.a }); }
  mover(dc, dr) { const [c, r] = partes(this.sel.a); const nc = Math.max(0, Math.min(COLS.length - 1, c + dc)), nr = Math.max(1, Math.min(this.nlin, r + dr)); this.setSel(COLS[nc] + nr); this.focarEntrada(); }
  ligar() {
    const el = this.el, inp = $(".cellin", el);
    el.addEventListener("pointerdown", (ev) => {
      const z = ev.target.closest("[data-z]");
      const td = ev.target.closest(".g td");
      if (td) {
        ev.preventDefault();
        this.commitEdicao();
        this.arrastando = true; this.colTab = null;
        if (ev.shiftKey) this.setSel(this.sel.a, td.dataset.a, true); else if (ev.ctrlKey || ev.metaKey) this.adicionarSel(td.dataset.a); else this.setSel(td.dataset.a);
        this.focarEntrada();
      }
      const thc = ev.target.closest(".g th[data-c]"), thr = ev.target.closest(".g th[data-r]");
      if (thc || thr) this.commitEdicao();
      const somar = ev.ctrlKey || ev.metaKey, sel = (a, b) => (somar ? this.adicionarSel(a, b) : this.setSel(a, b));
      if (thc) sel(thc.dataset.c + "1", thc.dataset.c + this.nlin);
      if (thr) sel("A" + thr.dataset.r, COLS[COLS.length - 1] + thr.dataset.r);
      if (ev.target.closest(".g th.corner")) { this.commitEdicao(); this.setSel("A1", COLS[COLS.length - 1] + this.nlin); this.emitSel({ canto: true }); if (this.editaveis) this.focarEntrada(); }
      if (z) this.emit({ tipo: "zona", zona: z.dataset.z });
      if (thc || thr) this.emitSel();
      if (z && z.dataset.z === "caixa-nome" && !ev.target.closest("input")) { ev.preventDefault(); this.commitEdicao(); this.abrirCaixaNome(); }
    });
    document.addEventListener("pointermove", (ev) => {
      if (!this.arrastando) return;
      const t = document.elementFromPoint(ev.clientX, ev.clientY);
      const td = t && t.closest && t.closest(".g td");
      if (td && el.contains(td) && td.dataset.a !== this.sel.b) this.setSel(this.sel.a, td.dataset.a, true);
    });
    document.addEventListener("pointerup", () => { if (this.arrastando) { this.arrastando = false; this.emitSel(); if (this.editaveis) inp.focus({ preventScroll: true }); } });
    // digitação na célula selecionada
    inp.addEventListener("input", () => {
      const a = this.sel.a;
      if (!this.editando) {
        if (!this.podeEditar(a)) { inp.value = ""; this.toast(this.msgTravada); this.emit({ tipo: "travada", a }); return; }
        this.editando = true;
      }
      const t = this.td(a); t.classList.add("edit"); t.textContent = inp.value; $(".fb", el).textContent = inp.value; inp.classList.add("ed");
    });
    inp.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault(); const ed = this.editando; this.commitEdicao();
        // depois de uma sequência de Tab, o Enter volta para a coluna onde você começou (como no Excel)
        if (!ev.shiftKey && this.colTab != null) { const r = partes(this.sel.a)[1]; this.setSel(COLS[this.colTab] + Math.min(this.nlin, r + 1)); this.colTab = null; this.focarEntrada(); }
        else this.mover(0, ev.shiftKey ? -1 : 1);
        if (!ed) this.emitSel(); return;
      }
      if (ev.key === "Tab") { ev.preventDefault(); if (this.colTab == null) this.colTab = partes(this.sel.a)[0]; this.commitEdicao(); this.mover(1, 0); return; }
      if (ev.key === "Escape") { this.cancelarEdicao(); return; }
      if (!this.editando && this.acaoTecla(ev.key, ev.ctrlKey || ev.metaKey, ev.shiftKey)) { ev.preventDefault(); if (!this.editando) this.focarEntrada(); }
    });
    inp.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== inp) this.commitEdicao(); }, 120));
    el.addEventListener("dblclick", (ev) => { const t = ev.target.closest(".tabx"); if (t && !$(".tabin", t)) { this.iniciarRenomear(t.dataset.aba); return; } });
    el.addEventListener("contextmenu", (ev) => { const t = ev.target.closest(".tabx"); if (!t) return; ev.preventDefault(); this.abrirMenu(t.dataset.aba, ev.clientX, ev.clientY); });
    document.addEventListener("pointerdown", (ev) => { if (!ev.target.closest || !ev.target.closest(".menu")) this.fecharMenu(); });
    el.addEventListener("dblclick", (ev) => {
      if (!ev.target.closest(".g td")) return;
      if (!this.editaveis) this.toast("Nesta cápsula a gente só explora a tela. Digitar nas células fica para o <b>Módulo 1</b>.");
      else this.editarCelula();
    });
    el.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-cmd]");
      if (b) {
        const cmd = b.dataset.cmd;
        if (cmd === "desfazer" || cmd === "refazer") { this.commitEdicao(); const ok = this[cmd](); this.emit({ tipo: cmd, ok, botao: true }); if (this.editaveis) this.focarEntrada(); return; }
        if (!this.aplicar(cmd)) this.toast("<b>" + b.title + "</b>: você vai usar esse botão no <b>Módulo " + MODULO_CMD[cmd] + "</b>. Por enquanto funcionam N, I, S e Cor de Preenchimento.");
        this.emit({ tipo: "cmd", cmd }); return;
      }
      if (ev.target.closest("[data-bl-fechar]")) { this.fecharBloco(); return; }
      if (ev.target.closest("[data-bk-voltar]")) { this.fecharArquivo(); this.emit({ tipo: "arquivo-fechar" }); return; }
      const sec = ev.target.closest("[data-bk-sec]");
      if (sec) { this.abrirArquivo(sec.dataset.bkSec); this.emit({ tipo: "arquivo-secao", secao: sec.dataset.bkSec }); return; }
      const ac = ev.target.closest("[data-bk-acao]");
      if (ac) { this.acaoArquivo(ac.dataset.bkAcao); return; }
      const ab = ev.target.closest("[data-bk-abrir]");
      if (ab) { this.toast("Abriria o arquivo <b>" + ab.dataset.bkAbrir + "</b>. Aqui no curso, ficamos neste."); return; }
      const g = ev.target.closest("[data-guia]");
      if (g && g.dataset.guia === "Arquivo") { this.commitEdicao(); this.abrirArquivo(); this.emit({ tipo: "guia", guia: "Arquivo" }); return; }
      if (g) { if (g.dataset.guia !== "Página Inicial") this.toast("A guia <b>" + g.dataset.guia + "</b> mostraria outros botões. Aqui ficamos na <b>Página Inicial</b>, a mais usada."); this.emit({ tipo: "guia", guia: g.dataset.guia }); return; }
      const t = ev.target.closest("[data-aba]");
      if (t && $(".tabin", t)) return;
      if (t) { this.commitEdicao(); this.trocarAba(t.dataset.aba); this.emit({ tipo: "aba", nome: t.dataset.aba }); return; }
      if (ev.target.closest("[data-add]")) { this.commitEdicao(); const n = this.novaAba(); if (n) this.emit({ tipo: "nova-aba", nome: n }); return; }
      if (ev.target.closest("[data-nav]")) { this.toast("Essas setas rolam as abas quando o arquivo tem muitas abas."); return; }
      const zb = ev.target.closest("[data-zoom]");
      if (zb) { this.setZoom(this.zoom + (zb.dataset.zoom === "+" ? 10 : -10)); this.emit({ tipo: "zoom", zoom: this.zoom }); return; }
      if (ev.target.closest(".fb") && this.editaveis) { this.toast("No Excel de verdade dá para corrigir aqui na <b>Barra de Fórmulas</b> também. No treino, use <kbd>F2</kbd> ou dois cliques na célula."); return; }
      if (ev.target.closest(".fxl")) this.toast("O <b>fx</b> abre o assistente de funções. Vamos usar no <b>Módulo 4</b>.");
    });
  }
  // ----- camada de ensino -----
  alvoEl(t) {
    if (typeof t !== "string") return t;
    if (/^[A-G]\d+$/.test(t)) return this.td(t);
    if (/^[\[.#]|^[a-z]+[\[.#]/.test(t)) return $(t, this.el);
    return $('[data-p="' + t + '"]', this.el);
  }
  rel(e) { const b = this.el.getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height, W: b.width, H: b.height }; }
  async w(ms) { const g = this.geracao; await espera(ms); if (g !== this.geracao) throw new Error("cancelado"); }
  spot(t, pad = 3) {
    const s = $(".spot", this.el);
    if (!t) { s.classList.remove("on"); return; }
    const p = this.rel(this.alvoEl(t));
    Object.assign(s.style, { left: p.x - pad + "px", top: p.y - pad + "px", width: p.w + pad * 2 + "px", height: p.h + pad * 2 + "px" });
    s.classList.add("on");
  }
  balao(t, html) {
    const b = $(".balao", this.el);
    if (!t) { b.classList.remove("on"); return; }
    const p = this.rel(this.alvoEl(t));
    b.innerHTML = html; b.style.left = "0px"; b.style.top = "0px";
    const bw = b.offsetWidth, bh = b.offsetHeight;
    const cx = p.x + Math.min(p.w / 2, 60);
    const left = Math.max(8, Math.min(p.W - bw - 8, cx - 18));
    const embaixo = p.y + p.h + bh + 14 < p.H;
    b.classList.toggle("baixo", embaixo); b.classList.toggle("cima", !embaixo);
    b.style.left = left + "px";
    b.style.top = (embaixo ? p.y + p.h + 10 : p.y - bh - 10) + "px";
    b.style.setProperty("--sx", Math.max(8, Math.min(bw - 20, cx - left - 6)) + "px");
    b.classList.add("on");
  }
  toast(html, tipo = "info", ms = 3200) {
    const t = $(".toast", this.el);
    t.innerHTML = html; t.className = "toast " + tipo + " on";
    clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove("on"), ms);
  }
  destacar(alvos) { this.limparDestaque(); [].concat(alvos).forEach((a) => { const e = this.alvoEl(a); if (e) e.classList.add("guia"); }); }
  limparDestaque() { $$(".guia", this.el).forEach((e) => e.classList.remove("guia")); }
  caderno(html) { const c = $(".caderno", this.el); if (html === null) { c.classList.remove("on"); return; } if (html !== undefined) c.innerHTML = html; c.style.top = $(".xo-fx", this.el).offsetTop + "px"; c.classList.add("on"); }
  // ----- animação (modo demonstração) -----
  async moverCursor(t, rapido = false) {
    const c = $(".cursor", this.el), p = this.rel(this.alvoEl(t));
    if (rapido) c.style.transitionDuration = ".22s, .22s, .3s";
    c.style.left = p.x + Math.min(p.w * 0.55, 40) + "px"; c.style.top = p.y + p.h * 0.5 + "px";
    c.classList.add("on");
    await this.w(rapido ? 240 : 750);
    c.style.transitionDuration = "";
  }
  anel() { const c = $(".cursor", this.el), a = document.createElement("div"); a.className = "anel"; a.style.left = c.style.left; a.style.top = c.style.top; this.el.appendChild(a); setTimeout(() => a.remove(), 500); }
  async clicar(t) {
    await this.moverCursor(t); this.anel();
    const e = this.alvoEl(t);
    if (e.matches(".g td")) this.setSel(e.dataset.a);
    else if (e.dataset.cmd) this.aplicar(e.dataset.cmd);
    else if (e.dataset.aba) this.trocarAba(e.dataset.aba);
    else if (e.dataset.zoom) this.setZoom(this.zoom + (e.dataset.zoom === "+" ? 10 : -10));
    else if (e.dataset.guia === "Arquivo") this.abrirArquivo();
    else if (e.dataset.guia) { $$("[data-guia]", this.el).forEach((g) => g.classList.toggle("on", g === e)); }
    else if (e.dataset.bkSec) this.abrirArquivo(e.dataset.bkSec);
    else if (e.dataset.bkAcao) this.acaoArquivo(e.dataset.bkAcao);
    else if (e.dataset.bkVoltar !== undefined) this.fecharArquivo();
    await this.w(380);
  }
  async arrastar(a, b) {
    await this.moverCursor(a); this.anel(); this.setSel(a);
    await this.w(250);
    const [c1, r1] = partes(a), [c2, r2] = partes(b);
    const passos = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
    for (let i = 1; i <= passos; i++) {
      const c = COLS[Math.round(c1 + ((c2 - c1) * i) / passos)], r = Math.round(r1 + ((r2 - r1) * i) / passos);
      await this.moverCursor(c + r, true); this.setSel(a, c + r);
    }
    await this.w(300);
  }
  async criarAbaAnim() { await this.moverCursor("[data-add]"); this.anel(); const n = this.novaAba(); await this.w(500); return n; }
  async renomearAnim(nome, novo) {
    const t = this.tab(nome); await this.moverCursor(t); this.anel(); await this.w(160); this.anel();
    const inp = this.abrirEdicaoAba(nome); inp.blur && inp.removeAttribute("autofocus");
    await this.w(500); inp.value = "";
    for (const ch of novo) { inp.value += ch; await this.w(110); }
    await this.w(300); await this.tecla("Enter ⏎", 450);
    inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await this.w(400);
  }
  async irParaAnim(txt) {
    await this.moverCursor("nb"); this.anel(); const nb = $(".nb", this.el);
    nb.innerHTML = '<span class="nbtxt"></span>'; const s = $(".nbtxt", nb); nb.classList.add("editando");
    await this.w(350);
    for (const ch of txt) { s.textContent += ch; await this.w(130); }
    await this.w(300); await this.tecla("Enter ⏎", 450);
    nb.classList.remove("editando"); this.irPara(txt); await this.w(500);
  }
  async atalho(nome, key, ctrl = false, shift = false, ms = 650) { // mostra a tecla e executa
    const k = $(".key", this.el); k.textContent = nome; k.classList.add("on"); await this.w(ms * 0.6);
    this.acaoTecla(key, ctrl, shift); await this.w(ms * 0.4); k.classList.remove("on"); await this.w(250);
  }
  async clicarCom(mod, a) { // Shift+clique ou Ctrl+clique
    const k = $(".key", this.el); k.textContent = mod + " (segurando)"; k.classList.add("on");
    await this.moverCursor(a); this.anel();
    if (mod === "Shift") this.setSel(this.sel.a, a, true); else this.adicionarSel(a);
    await this.w(500); k.classList.remove("on"); await this.w(250);
  }
  async arrastarCtrl(a, b) {
    const k = $(".key", this.el); k.textContent = "Ctrl (segurando)"; k.classList.add("on");
    await this.moverCursor(a); this.anel(); this.adicionarSel(a); await this.w(250);
    const [c1, r1] = partes(a), [c2, r2] = partes(b), n = Math.max(Math.abs(c2 - c1), Math.abs(r2 - r1));
    for (let i = 1; i <= n; i++) { const c = COLS[Math.round(c1 + ((c2 - c1) * i) / n)], r = Math.round(r1 + ((r2 - r1) * i) / n); await this.moverCursor(c + r, true); this.setSel(a, c + r, true); }
    await this.w(400); k.classList.remove("on"); await this.w(250);
  }
  async editarAnim(a, apagar, acrescentar, vel = 120) { // F2: corrige o fim do texto sem redigitar
    await this.tecla("F2", 500);
    const t = this.td(a), fb = $(".fb", this.el); let s = this.textoBarra(a); t.classList.add("edit");
    const mostra = () => { t.innerHTML = ""; t.append(s); const c = document.createElement("span"); c.className = "caret"; t.append(c); fb.textContent = s; };
    mostra(); await this.w(500);
    for (let i = 0; i < apagar; i++) { s = s.slice(0, -1); mostra(); await this.w(vel); }
    for (const ch of acrescentar) { s += ch; mostra(); await this.w(vel); }
    await this.w(350); await this.tecla("Enter ⏎", 500); this.gravarTexto(a, s);
  }
  async digitarTab(a, texto, vel = 100) { await this.digitar(a, texto, vel); await this.tecla("Tab ⇥", 450); this.gravarTexto(a, texto); const [c, r] = partes(a); this.setSel(COLS[Math.min(COLS.length - 1, c + 1)] + r); }
  async digitarTexto(a, texto, vel = 110) { await this.digitar(a, texto, vel); await this.tecla("Enter ⏎", 500); this.gravarTexto(a, texto); }
  async tecla(nome, ms = 700) { const k = $(".key", this.el); k.textContent = nome; k.classList.add("on"); await this.w(ms); k.classList.remove("on"); }
  async digitar(a, texto, vel = 110) {
    const t = this.td(a); t.classList.add("edit"); let s = "";
    for (const ch of texto) { s += ch; t.textContent = s; $(".fb", this.el).textContent = s; await this.w(vel); }
    await this.w(300);
  }
  async confirmar(a, valor) { await this.tecla("Enter ⏎", 550); this.setValor(a, valor); this.flashFormulas(); }
}

// =============== componentes de exercício (fora da janela) ===============
function escolha(box, { enun, ops, certo, okMsg, ruimMsg }) {
  box.innerHTML = '<div class="enun">' + enun + '</div><div class="ops">' + ops.map((o, i) => '<button class="op" data-k="' + i + '">' + o + "</button>").join("") + '</div><div class="out"></div>';
  $$(".op", box).forEach((b) => (b.onclick = () => {
    const ok = +b.dataset.k === certo;
    $$(".op", box).forEach((x) => x.classList.remove("right", "wrong")); b.classList.add(ok ? "right" : "wrong");
    $(".out", box).innerHTML = ok ? '<div class="fbk ok"><b>Isso! ✅</b>' + okMsg + "</div>" : '<div class="fbk bad"><b>Não é essa.</b>' + (typeof ruimMsg === "function" ? ruimMsg(+b.dataset.k) : ruimMsg) + "</div>";
  }));
}
function resposta(box, { enun, checar, ph = "" }) {
  box.innerHTML = '<div class="enun">' + enun + '</div><div class="row"><input class="inp" placeholder="' + ph + '" aria-label="Sua resposta"><button class="btn pri">Conferir</button></div><div class="out"></div>';
  const go = () => { const r = checar($(".inp", box).value.trim()); $(".out", box).innerHTML = '<div class="fbk ' + (r.ok ? "ok" : "bad") + '"><b>' + (r.ok ? "Isso! ✅" : "Ainda não.") + "</b>" + r.msg + "</div>"; };
  $(".btn", box).onclick = go; $(".inp", box).onkeydown = (e) => { if (e.key === "Enter") go(); };
}
const lerNumero = (s) => { const t = s.replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}\b)/g, "").replace(",", "."); return t === "" ? NaN : Number(t); };

// Lista de tarefas guiadas sobre uma janela interativa (fase "Pratique junto")
function tarefasGuiadas({ host, tarefas, opcoesJanela = {}, aoTerminar }) {
  host.innerHTML = '<div class="card"><div class="row" style="justify-content:space-between"><span class="passo-n tn"></span><div class="row"><button class="btn dk">💡 Dica</button><button class="btn rst">↺ Recomeçar</button></div></div><ol class="tarefas"></ol><div class="tout"></div></div><div class="jw" style="margin-top:14px"></div>';
  let k = 0, erros = 0, nd = 0;
  const out = (cls, html) => ($(".tout", host).innerHTML = '<div class="fbk ' + cls + '">' + html + "</div>");
  const lista = () => {
    $(".tarefas", host).innerHTML = tarefas.map((t, i) => '<li class="' + (i < k ? "ok" : i === k ? "atual" : "") + '">' + t.txt + "</li>").join("");
    $(".tn", host).textContent = k < tarefas.length ? "Tarefa " + (k + 1) + " de " + tarefas.length : "Todas as tarefas feitas";
    $(".dk", host).disabled = k >= tarefas.length;
  };
  const j = new Janela($(".jw", host), { ...opcoesJanela, interativo: true, aoEvento: (ev, j) => {
    if (k >= tarefas.length) return;
    const t = tarefas[k];
    if (t.teste(ev, j)) {
      out("ok", "<b>Certo! ✅</b>" + t.ok(j)); j.toast("✓ Certo!", "ok", 1400); j.limparDestaque();
      k++; erros = 0; nd = 0; lista();
      if (k === tarefas.length && aoTerminar) $(".tout", host).innerHTML += aoTerminar();
      return;
    }
    const m = t.erro(ev, j);
    if (m) { erros++; out("bad", "<b>Ainda não.</b>" + m); j.toast("Ainda não. Leia a explicação acima da tela.", "bad", 1800); if (erros >= 2) j.destacar(t.alvo); }
  } });
  $(".dk", host).onclick = () => { const t = tarefas[k]; if (!t) return; const d = Math.min(nd, t.dicas.length - 1); out("info", "<b>💡 Dica " + (d + 1) + " de " + t.dicas.length + "</b>" + t.dicas[d]); if (d === t.dicas.length - 1) j.destacar(t.alvo); nd++; };
  $(".rst", host).onclick = () => { k = 0; erros = 0; nd = 0; j.carregarArquivo(j.arqInicial); $(".tout", host).innerHTML = ""; lista(); };
  lista();
  return j;
}

// Player da fase "Aprenda"
let passo = 0, token = 0, jDemo = null, PASSOS = [];
function montaAprenda({ titulo, lead, passos, opcoesJanela = {} }) {
  PASSOS = passos;
  main.innerHTML = "<h1>" + titulo + '</h1><p class="lead">' + lead + "</p>" +
    '<div class="card narr"><div class="row" style="justify-content:space-between"><span class="passo-n" id="pn"></span><div class="row"><button class="btn" id="ant">◀ Voltar</button><button class="btn" id="rep">↺ Repetir</button><button class="btn pri" id="prox">Próximo ▶</button></div></div><div class="dots" id="dots"></div><div class="txt" id="txt"></div></div>' +
    '<div id="demo"></div><p class="hint" style="margin-top:10px">Dica: vá no seu ritmo. Se algo passou rápido demais, use <b>Repetir</b>.</p>';
  jDemo = new Janela($("#demo"), opcoesJanela);
  $("#ant").onclick = () => irPasso(passo - 1);
  $("#rep").onclick = () => irPasso(passo);
  $("#prox").onclick = () => { if (passo < PASSOS.length - 1) irPasso(passo + 1); else { concluiFase(0); abrirFase(1); } };
  irPasso(passo);
}
async function irPasso(i) {
  if (i < 0 || i >= PASSOS.length) return;
  const meu = ++token; passo = i;
  const j = jDemo;
  j.cancelarAnimacoes(); j.carregarArquivo(j.arqInicial);
  for (let k = 0; k < i; k++) PASSOS[k].fim && PASSOS[k].fim(j);
  $("#pn").textContent = "Passo " + (i + 1) + " de " + PASSOS.length;
  $("#dots").innerHTML = PASSOS.map((_, k) => "<i class='" + (k < i ? "v" : k === i ? "at" : "") + "'></i>").join("");
  $("#txt").innerHTML = PASSOS[i].t;
  $("#ant").disabled = i === 0;
  $("#prox").textContent = i === PASSOS.length - 1 ? "Pratique junto ▶" : "Próximo ▶";
  try { await j.w(250); await PASSOS[i].anim(j); } catch (e) { /* passo interrompido pelo aluno */ }
  if (meu === token) { j.spot(null); j.balao(null); }
}

// Navegação entre as 4 fases
const main = $("#main");
let FASES = [];
const feitas = new Set();
// progresso do aluno: guardado só no navegador dele (sem login, sem servidor)
function marcarAulaConcluida(id) { if (!id) return; try { const p = JSON.parse(localStorage.getItem("hubredi-progresso") || "{}"); p[id] = Date.now(); localStorage.setItem("hubredi-progresso", JSON.stringify(p)); } catch (e) {} }
function concluiFase(i) { if (i === 3) marcarAulaConcluida(window.CAPSULA_ID); feitas.add(i); $$(".fase").forEach((b) => b.classList.toggle("done", feitas.has(+b.dataset.f))); }
function abrirFase(i) { token++; if (jDemo) jDemo.geracao++; $$(".fase").forEach((b) => b.classList.toggle("on", +b.dataset.f === i)); FASES[i](); window.scrollTo(0, 0); }
function iniciarCapsula(fases) { FASES = fases; $$(".fase").forEach((b) => (b.onclick = () => abrirFase(+b.dataset.f))); abrirFase(0); }
