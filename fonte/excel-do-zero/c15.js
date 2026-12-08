// =====================================================================
//  Cápsula 1.5 · Atalhos de navegação
// =====================================================================
const OPC_15 = { arquivo: ARQ_GERAL, editaveis: [], msgTravada: "Nesta cápsula a gente só <b>navega</b>. Os dados ficam protegidos." };
const ULT = GERAL.length + 1; // última linha da lista (41)
const L_BURACO = linhaDe(SEM_TELEFONE); // linha sem telefone (18)
const SOMA_GERAL = GERAL.reduce((t, v) => t + v[5], 0);

const PASSOS_15 = [
  { t: "Esta lista tem <b>" + GERAL.length + " vendedores</b>, de todas as cidades. Rolar com o mouse até o fim cansa (e numa lista de 10 mil linhas, nem dá). As <b>setas</b> do teclado andam uma célula por vez…",
    anim: async (j) => { await j.clicar("A2"); for (let i = 0; i < 3; i++) await j.atalho("↓", "ArrowDown", false, false, 450); j.balao("A5", "Uma célula por toque: devagar"); await j.w(2000); } },
  { t: "…mas com <kbd>Ctrl</kbd> elas <b>saltam</b>. <kbd>Ctrl</kbd>+<kbd>↓</kbd> vai direto até a <b>última célula preenchida</b> do bloco. <kbd>Ctrl</kbd>+<kbd>↑</kbd> volta para o topo.",
    anim: async (j) => { await j.clicar("A2"); await j.atalho("Ctrl + ↓", "ArrowDown", true, false, 800); j.balao("A" + ULT, "Linha " + ULT + ": a última da lista, num salto"); await j.w(2400); j.balao(null); await j.atalho("Ctrl + ↑", "ArrowUp", true, false, 800); j.balao("A1", "E de volta ao título"); await j.w(1800); } },
  { t: "Para os lados é igual: <kbd>Ctrl</kbd>+<kbd>→</kbd> vai até a última coluna preenchida da linha, e <kbd>Ctrl</kbd>+<kbd>←</kbd> volta para a primeira.",
    anim: async (j) => { await j.clicar("A5"); await j.atalho("Ctrl + →", "ArrowRight", true, false, 800); j.balao("F5", "Fim da linha: coluna F"); await j.w(1900); j.balao(null); await j.atalho("Ctrl + ←", "ArrowLeft", true, false, 800); j.balao("A5", "Começo da linha"); await j.w(1600); } },
  { t: "Atenção aos <b>buracos</b>: o Ctrl+seta para <b>antes de uma célula vazia</b>. Na coluna de telefones, um vendedor está sem número, e o salto para no meio do caminho. Por isso, para chegar ao fim de uma lista, use uma coluna <b>sem buracos</b>, como a dos nomes.",
    anim: async (j) => { await j.clicar("C2"); await j.atalho("Ctrl + ↓", "ArrowDown", true, false, 800); j.balao("C" + (L_BURACO - 1), "Parou na linha " + (L_BURACO - 1) + ": a C" + L_BURACO + " está vazia"); await j.w(2600); j.balao(null); await j.atalho("Ctrl + ↓", "ArrowDown", true, false, 700); await j.atalho("Ctrl + ↓", "ArrowDown", true, false, 700); j.balao("C" + ULT, "Precisou de mais dois saltos para chegar ao fim"); await j.w(2400); } },
  { t: "Dois atalhos para os extremos: <kbd>Ctrl</kbd>+<kbd>End</kbd> leva à <b>última célula usada</b> (o canto de baixo, à direita, da tabela) e <kbd>Ctrl</kbd>+<kbd>Home</kbd> volta para a <b>A1</b>, de qualquer lugar.",
    anim: async (j) => { await j.clicar("C6"); await j.atalho("Ctrl + End", "End", true, false, 800); j.balao("F" + ULT, "Ctrl+End: última célula usada"); await j.w(2200); j.balao(null); await j.atalho("Ctrl + Home", "Home", true, false, 800); j.balao("A1", "Ctrl+Home: casa (A1)"); await j.w(1800); } },
  { t: "Agora junte com o <kbd>Shift</kbd> da cápsula 1.2: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd> <b>seleciona</b> da célula atual até o fim do bloco. Todas as vendas, sem arrastar, e a barra de status já mostra o total.",
    anim: async (j) => { await j.clicar("F2"); await j.atalho("Ctrl + Shift + ↓", "ArrowDown", true, true, 900); j.spot("calc"); j.balao("calc", "Soma das " + GERAL.length + " vendas"); await j.w(2600); },
    fim: (j) => j.setSel("F2", "F" + ULT) },
  { t: "O combo para pegar a tabela toda: na <b>A1</b>, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>→</kbd> (o título inteiro) e depois <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd> (até a última linha).",
    anim: async (j) => { await j.clicar("A1"); await j.atalho("Ctrl + Shift + →", "ArrowRight", true, true, 900); j.balao("F1", "A1:F1"); await j.w(1500); j.balao(null); await j.atalho("Ctrl + Shift + ↓", "ArrowDown", true, true, 900); j.balao("F" + ULT, "A1:F" + ULT + ": a tabela toda"); await j.w(2400); } },
  { t: "Resumindo: <b>Ctrl+seta</b> salta até a borda do bloco (cuidado com os buracos), <b>Ctrl+Home</b> e <b>Ctrl+End</b> vão aos extremos, e com <b>Shift</b> junto você seleciona enquanto salta.",
    anim: async (j) => { j.spot("grade"); await j.w(1500); j.spot(null); } },
];

const comb = (ev, c) => ev.tipo === "sel" && ev.combo === c;
const TAREFAS_15 = [
  { txt: "Clique na <b>A2</b> e chegue ao <b>último vendedor</b> da lista com <kbd>Ctrl</kbd>+<kbd>↓</kbd>.", alvo: "A2",
    teste: (ev) => comb(ev, "Ctrl+ArrowDown") && ev.a === "A" + ULT,
    erro: (ev) => {
      if (ev.tipo !== "sel") return null;
      if (ev.a === "A" + ULT && !ev.combo) return "Chegou rolando e clicando. Funciona, mas o treino é o atalho: clique na A2 e aperte <b>Ctrl+↓</b>.";
      if (comb(ev, "Ctrl+ArrowDown")) return "O salto parou na <b>" + ev.a + "</b>. Comece na coluna dos nomes, na <b>A2</b>.";
      return null;
    },
    ok: () => "Linha " + ULT + ", <b>" + GERAL[GERAL.length - 1][0] + "</b>: o último da lista, num toque.",
    dicas: ["Clique na A2. Segure Ctrl e aperte a seta para baixo.", "As setas ficam no canto de baixo, à direita do teclado."] },
  { txt: "Volte para o topo da planilha com <kbd>Ctrl</kbd>+<kbd>Home</kbd>.", alvo: "A1",
    teste: (ev) => comb(ev, "Ctrl+Home"),
    erro: (ev) => (ev.tipo === "sel" && ev.a === "A1" && ev.combo !== "Ctrl+Home" ? "Chegou na A1, mas o treino é o <b>Ctrl+Home</b>. Clique em qualquer célula lá embaixo e tente o atalho." : null),
    ok: () => "De volta à A1, de onde quer que você esteja.",
    dicas: ["Segure Ctrl e aperte Home.", "Em alguns notebooks o Home divide a tecla com a seta para a esquerda: aí é <b>Ctrl+Fn+←</b>."] },
  { txt: "Vá até a <b>última célula usada</b> da tabela com <kbd>Ctrl</kbd>+<kbd>End</kbd>.", alvo: "F" + ULT,
    teste: (ev) => comb(ev, "Ctrl+End"),
    erro: () => null,
    ok: () => "<b>F" + ULT + "</b>: a última linha e a última coluna com dados. É um jeito rápido de saber o tamanho de uma planilha.",
    dicas: ["Segure Ctrl e aperte End.", "Em notebooks pode ser <b>Ctrl+Fn+→</b>."] },
  { txt: "Clique na <b>C2</b> (telefones) e aperte <kbd>Ctrl</kbd>+<kbd>↓</kbd> <b>uma vez</b>. Onde o salto parou?", alvo: "C2",
    teste: (ev) => comb(ev, "Ctrl+ArrowDown") && ev.a === "C" + (L_BURACO - 1),
    erro: (ev) => (comb(ev, "Ctrl+ArrowDown") ? "O salto foi para a <b>" + ev.a + "</b>. Comece na <b>C2</b> e aperte Ctrl+↓ só uma vez." : null),
    ok: () => "Parou na <b>C" + (L_BURACO - 1) + "</b>, no meio da lista: a C" + L_BURACO + " está vazia porque o <b>" + SEM_TELEFONE + "</b> está sem telefone. Ctrl+↓ para antes dos buracos.",
    dicas: ["Clique na C2, segure Ctrl e aperte ↓ uma vez só.", "A C2 está destacada."] },
  { txt: "Selecione <b>todas as vendas</b>: clique na <b>F2</b> e aperte <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd>.", alvo: "F2",
    teste: (ev) => comb(ev, "Ctrl+Shift+ArrowDown") && ev.rot === "F2:F" + ULT,
    erro: (ev) => {
      if (ev.tipo !== "sel") return null;
      if (ev.rot === "F2:F" + ULT) return "Chegou arrastando. Funciona, mas teste o atalho: clique na F2 e aperte <b>Ctrl+Shift+↓</b>.";
      if (comb(ev, "Ctrl+Shift+ArrowDown")) return "Selecionou <b>" + ev.rot + "</b>. Comece na <b>F2</b>, a primeira venda.";
      return null;
    },
    ok: () => "F2:F" + ULT + " selecionado. Soma de todas as vendas: <b>" + SOMA_GERAL.toLocaleString("pt-BR") + "</b>.",
    dicas: ["Clique na F2. Segure Ctrl e Shift juntos e aperte ↓.", "A F2 está destacada."] },
  { txt: "Selecione a <b>tabela inteira</b> só com o teclado: na <b>A1</b>, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>→</kbd> e depois <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd>.", alvo: "A1",
    teste: (ev) => ev.tipo === "sel" && ev.rot === "A1:F" + ULT,
    erro: (ev) => (ev.tipo === "sel" && ev.combo === "Ctrl+Shift+ArrowDown" && ev.rot !== "A1:F" + ULT ? "Ficou <b>" + ev.rot + "</b>. Comece na <b>A1</b>: primeiro Ctrl+Shift+→, depois Ctrl+Shift+↓." : null),
    ok: (j) => "A1:F" + ULT + ": a tabela toda, sem encostar no mouse.",
    dicas: ["Ctrl+Home para ir à A1. Depois Ctrl+Shift+→. Depois Ctrl+Shift+↓.", "Ctrl+A também pega a tabela, mas o combo com setas é útil quando você quer só um pedaço (só até certa coluna, por exemplo)."] },
];

function faseAprenda15() {
  montaAprenda({ titulo: "Atalhos de navegação", lead: "Ctrl+setas, Ctrl+Home, Ctrl+End e Ctrl+Shift: atravesse e selecione listas grandes sem rolar a tela.", passos: PASSOS_15, opcoesJanela: { arquivo: ARQ_GERAL } });
}
function fasePratique15() {
  main.innerHTML = '<h1>Pratique junto</h1><p class="lead">Use o teclado. Clique numa célula da planilha antes, para ela receber as teclas.</p><div id="t1"></div><div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ir para o desafio ▶</button></div>';
  tarefasGuiadas({ host: $("#t1"), tarefas: TAREFAS_15, opcoesJanela: OPC_15,
    aoTerminar: () => { concluiFase(1); return '<div class="fbk ok"><b>Agora você anda pela planilha como quem usa Excel todo dia! 🎉</b>Ctrl+setas, Ctrl+Home, Ctrl+End e Ctrl+Shift. Agora sem ajuda.</div>'; } });
  $("#seg").onclick = () => abrirFase(2);
}
function faseSozinho15() {
  main.innerHTML = '<h1>Agora sozinho</h1><p class="lead">Responda usando os atalhos na planilha abaixo (sem rolar a tela, se conseguir!).</p>' +
    '<div class="card"><div class="passo-n">Desafio</div><div class="qs"><div class="q" id="d1"></div><div class="q" id="d2"></div><div class="q" id="d3"></div><div class="q" id="d4"></div></div></div>' +
    '<div id="jw" style="margin-top:14px"></div>' +
    '<div class="card" style="margin-top:16px"><div class="passo-n">Perguntas rápidas</div><div class="qs"><div class="q" id="c1"></div><div class="q" id="c2"></div><div class="q" id="c3"></div></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ver o resumo ▶</button></div>';
  new Janela($("#jw"), { interativo: true, ...OPC_15 });
  const nome = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  const ultimo = GERAL[GERAL.length - 1][0];
  resposta($("#d1"), { enun: "<b>1.</b> Qual é o nome do <b>último vendedor</b> da lista?", ph: "nome",
    checar: (s) => (nome(s).startsWith(nome(ultimo).split(" ")[0]) ? { ok: true, msg: ultimo + ", na linha " + ULT + ". A2 e Ctrl+↓." } : { ok: false, msg: "Clique na A2 e aperte Ctrl+↓: o nome que aparecer é a resposta." }) });
  resposta($("#d2"), { enun: "<b>2.</b> Quantos vendedores há na lista? (Dica: A2, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↓</kbd> e olhe a <b>Contagem</b>.)", ph: "número",
    checar: (s) => { const n = lerNumero(s);
      if (n === GERAL.length) return { ok: true, msg: GERAL.length + " vendedores. Sem contar um por um!" };
      if (n === GERAL.length + 1) return { ok: false, msg: "Você contou o título junto. Comece na <b>A2</b>, não na A1." };
      return { ok: false, msg: "Selecione os nomes da A2 até o fim com Ctrl+Shift+↓ e leia a Contagem na barra de status." }; } });
  resposta($("#d3"), { enun: "<b>3.</b> Um vendedor está <b>sem telefone</b>. Quem é?", ph: "nome",
    checar: (s) => (nome(s).includes("santos") ? { ok: true, msg: SEM_TELEFONE + " (linha " + L_BURACO + "). O Ctrl+↓ na coluna C entrega o buraco: ele para logo acima." } : { ok: false, msg: "Clique na C2 e aperte Ctrl+↓: o salto para logo <b>antes</b> do buraco. A pessoa da linha seguinte é a resposta." }) });
  resposta($("#d4"), { enun: "<b>4.</b> Qual é a <b>soma de todas as vendas</b>?", ph: "número",
    checar: (s) => { const n = lerNumero(s);
      if (n === SOMA_GERAL) return { ok: true, msg: "R$ " + SOMA_GERAL.toLocaleString("pt-BR") + ". F2 e Ctrl+Shift+↓." };
      return { ok: false, msg: "Clique na F2, aperte Ctrl+Shift+↓ e leia a Soma na barra de status." }; } });
  escolha($("#c1"), { enun: "<kbd>Ctrl</kbd>+<kbd>End</kbd> leva você para…", ops: ["A última linha da planilha (1.048.576)", "A última célula usada (o canto de baixo, à direita, dos dados)", "A célula A1", "A última aba"], certo: 1,
    okMsg: "A última célula usada: um jeito rápido de ver o tamanho dos dados.", ruimMsg: "Ctrl+Home vai para a A1. O Ctrl+End vai para o outro extremo dos <b>dados</b>." });
  escolha($("#c2"), { enun: "O <kbd>Ctrl</kbd>+<kbd>↓</kbd> parou no meio da coluna, longe do fim. O motivo mais provável é:", ops: ["O teclado travou", "Existe uma célula vazia logo abaixo", "A planilha acabou", "A coluna tem texto"], certo: 1,
    okMsg: "Ctrl+seta para antes dos buracos. Aperte de novo para continuar.", ruimMsg: "Lembre da coluna dos telefones." });
  escolha($("#c3"), { enun: "Para selecionar da célula atual até o fim da coluna, sem arrastar:", ops: ["Ctrl+↓", "Shift+↓", "Ctrl+Shift+↓", "Ctrl+A"], certo: 2,
    okMsg: "Ctrl salta, Shift seleciona: juntos, selecionam enquanto saltam.", ruimMsg: "Ctrl+↓ só anda; Shift+↓ seleciona uma célula por vez. Qual junta os dois?" });
  $("#seg").onclick = () => { concluiFase(2); abrirFase(3); };
}
function faseResumo15() {
  main.innerHTML = '<h1>Resumo da cápsula</h1><p class="lead">Os atalhos que mais economizam tempo no dia a dia.</p><div class="resumo">' +
    '<div class="card"><h3>⤓ Ctrl + setas</h3>Salta até a última célula preenchida do bloco, na direção da seta.</div>' +
    '<div class="card"><h3>🕳️ Cuidado com buracos</h3>Uma célula vazia faz o salto parar antes dela. Para achar o fim de uma lista, use uma coluna sem buracos.</div>' +
    '<div class="card"><h3>🏠 Ctrl + Home</h3>Volta para a A1, de qualquer lugar.</div>' +
    '<div class="card"><h3>🏁 Ctrl + End</h3>Vai para a última célula usada (canto de baixo, à direita, dos dados).</div>' +
    '<div class="card"><h3>⇧ Ctrl + Shift + seta</h3>Seleciona enquanto salta: uma coluna inteira de dados num toque.</div>' +
    '<div class="card"><h3>▦ A tabela toda</h3>A1, Ctrl+Shift+→ e Ctrl+Shift+↓ (ou Ctrl+A).</div>' +
    '<div class="card"><h3>⚠️ Erros comuns</h3><ul><li>Confiar no Ctrl+↓ numa coluna com buracos.</li><li>Esquecer de clicar numa célula antes (as teclas vão para outro lugar).</li><li>Começar a seleção no título sem querer.</li></ul></div>' +
    '<div class="card"><h3>⌨️ Atalhos</h3><kbd>Ctrl</kbd>+setas · <kbd>Ctrl</kbd>+<kbd>Home</kbd> · <kbd>Ctrl</kbd>+<kbd>End</kbd> · <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+setas</div>' +
    '<div class="card"><h3>🔗 Ponte para o Excel de verdade</h3>Numa planilha vazia, aperte Ctrl+↓: você vai parar na linha 1.048.576. Ctrl+Home traz você de volta. Em notebooks sem Home e End, tente <kbd>Ctrl</kbd>+<kbd>Fn</kbd>+setas.</div>' +
    '<div class="card"><h3>🟩 No Google Sheets é assim</h3>Ctrl+setas, Ctrl+Home, Ctrl+End e Ctrl+Shift+setas funcionam do mesmo jeito.</div>' +
    '</div><div class="card" style="margin-top:14px"><div class="passo-n">Próximo</div><div class="big" style="margin-top:4px">Mini projeto do Módulo 1: lista de contatos</div><p class="hint" style="margin:4px 0 0">Junte tudo o que você aprendeu neste módulo no Excel online de verdade.</p></div>';
  concluiFase(3);
}
iniciarCapsula([faseAprenda15, fasePratique15, faseSozinho15, faseResumo15]);
