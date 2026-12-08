// =====================================================================
//  Cápsula 1.2 · Selecionar
// =====================================================================
const OPC_12 = { arquivo: ARQ_CADASTRO, editaveis: [], msgTravada: "Nesta cápsula a gente só <b>seleciona</b>. Digitar e apagar é na próxima, a 1.3." };
const somaVendas = (lista) => lista.reduce((t, v) => t + v[4], 0);
const brl = (n) => n.toLocaleString("pt-BR");
// a seleção atual tem exatamente estas células? (aceita qualquer ordem de seleção)
const selIgual = (j, ...ints) => { const a = j.celulasSel().sort().join(), b = [...new Set(ints.flatMap((i) => { const [x, y = x] = i.split(":"); return celulas(x, y); }))].sort().join(); return a === b; };

const PASSOS_12 = [
  { t: "Quase tudo no Excel começa do mesmo jeito: <b>primeiro você seleciona, depois manda fazer</b> (pintar, apagar, copiar, somar). Uma célula selecionada ganha a <span class='dest'>borda verde</span>, e a Caixa de Nome mostra o endereço dela.",
    anim: async (j) => { await j.clicar("A3"); j.balao("A3", "Uma célula selecionada: borda verde"); await j.w(2000); j.balao(null); j.spot("nb"); j.balao("nb", "Caixa de Nome: <b>A3</b>"); await j.w(1800); } },
  { t: "Para pegar várias células vizinhas, <b>clique e arraste</b>. A área fica sombreada e uma célula continua branca: é a <span class='dest'>célula ativa</span>, onde entraria o que você digitar. Olhe a <b>barra de status</b>, lá embaixo: ela já contou os nomes.",
    anim: async (j) => { await j.arrastar("A2", "A13"); j.balao("A13", "Área <b>A2:A13</b>: os 12 nomes"); await j.w(2000); j.balao(null); j.spot("calc"); j.balao("calc", "Contagem: 12"); await j.w(2200); },
    fim: (j) => j.setSel("A2", "A13") },
  { t: "Área grande demais para arrastar? Use o <span class='dest'>Shift</span>: clique na primeira célula e, <b>segurando Shift</b>, clique na última. O Excel pega tudo o que está entre as duas. Agora a barra de status mostra a <b>Soma</b> das vendas.",
    anim: async (j) => { await j.clicar("E2"); j.balao("E2", "1º: clique na primeira"); await j.w(1500); j.balao(null); await j.clicarCom("Shift", "E13"); j.balao("E13", "2º: <b>Shift</b> + clique na última"); await j.w(1800); j.balao(null); j.spot("calc"); j.balao("calc", "Soma das vendas de São Paulo"); await j.w(2400); },
    fim: (j) => j.setSel("E2", "E13") },
  { t: "Dá para fazer o mesmo só com o teclado: segure <kbd>Shift</kbd> e use as <b>setas</b>. Cada toque estica a seleção uma célula para o lado da seta.",
    anim: async (j) => { await j.clicar("B2"); for (let i = 0; i < 3; i++) await j.atalho("Shift + ↓", "ArrowDown", false, true, 520); await j.atalho("Shift + →", "ArrowRight", false, true, 520); j.balao("C5", "<b>B2:C5</b>, sem tocar no mouse"); await j.w(2200); } },
  { t: "Já vimos que clicar na <b>letra</b> ou no <b>número</b> pega a coluna ou a linha inteira. E para pegar <b>tudo</b>: <kbd>Ctrl</kbd>+<kbd>A</kbd>. O primeiro Ctrl+A seleciona a <b>tabela</b> em que você está; o segundo, a <b>planilha inteira</b>. O quadradinho no canto, entre o A e o 1, também seleciona tudo.",
    anim: async (j) => { await j.clicar("C4"); await j.atalho("Ctrl + A", "a", true, false, 700); j.balao("E13", "1º Ctrl+A: a tabela (<b>A1:E13</b>)"); await j.w(2200); j.balao(null); await j.atalho("Ctrl + A", "a", true, false, 700); j.spot("th.corner", 2); j.balao("th.corner", "2º Ctrl+A: tudo. Esse canto faz o mesmo"); await j.w(2600); } },
  { t: "E se as células <b>não</b> estão lado a lado? Selecione a primeira área, <b>segure <kbd>Ctrl</kbd></b> e selecione a próxima. Aqui: nomes (coluna A) e vendas (coluna E), pulando o que está no meio. A barra de status soma só o que é número.",
    anim: async (j) => { await j.arrastar("A2", "A13"); await j.w(400); await j.arrastarCtrl("E2", "E13"); j.balao("E13", "Duas áreas separadas, uma seleção só"); await j.w(2200); j.balao(null); j.spot("calc"); await j.w(1800); },
    fim: (j) => { j.setSel("A2", "A13"); j.adicionarSel("E2", "E13"); } },
  { t: "Agora a regra de ouro na prática: com as duas áreas selecionadas, um clique em <b>Negrito (N)</b> vale para <b>todas</b> as células selecionadas de uma vez.",
    anim: async (j) => { j.spot('[data-cmd="neg"]', 4); await j.w(900); j.spot(null); await j.clicar('[data-cmd="neg"]'); j.balao("A7", "Selecionou uma vez, aplicou em 24 células"); await j.w(2600); },
    fim: (j) => j.aplicar("neg") },
  { t: "Resumindo: <b>arraste</b> para áreas pequenas, <b>Shift + clique</b> (ou Shift + setas) para áreas grandes, <b>Ctrl</b> para juntar áreas separadas e <b>Ctrl+A</b> para tudo. Sempre: <b>primeiro seleciona, depois age</b>.",
    anim: async (j) => { j.spot("calc"); await j.w(1500); j.spot(null); } },
];

const naSP12 = (j) => j.ativa === "São Paulo";
const TAREFAS_12 = [
  { txt: "Selecione os <b>nomes dos vendedores</b>, de A2 até A13, clicando e arrastando.", alvo: "A2",
    teste: (ev, j) => ev.tipo === "sel" && naSP12(j) && ev.rot === "A2:A13",
    erro: (ev) => {
      if (ev.tipo !== "sel") return null;
      if (ev.rot === "A2") return null; // só clicou: ainda vai arrastar
      if (/^A\d+:A\d+$/.test(ev.rot)) return "Você selecionou <b>" + ev.rot + "</b>. Comece na <b>A2</b> (o primeiro nome, abaixo do título) e solte na <b>A13</b> (o último).";
      return "Você selecionou <b>" + ev.rot + "</b>. Clique na A2, segure o botão do mouse e desça até a A13 antes de soltar.";
    },
    ok: () => "Isso: <b>A2:A13</b>. Veja na barra de status: <b>Contagem: 12</b>. Repare também que a A2 ficou branca: é a célula ativa.",
    dicas: ["Os nomes estão na coluna A, da linha 2 até a 13.", "Clique na A2 (destacada), segure e arraste até a A13."] },
  { txt: "Selecione as <b>vendas</b>, de E2 até E13, <b>sem arrastar</b>: clique na E2 e, segurando <kbd>Shift</kbd>, clique na E13.", alvo: "E13",
    teste: (ev, j) => ev.tipo === "sel" && naSP12(j) && ev.rot === "E2:E13",
    erro: (ev) => {
      if (ev.tipo !== "sel" || ev.rot === "E2") return null;
      if (ev.rot === "E13") return "Sem o Shift, o clique na E13 seleciona só ela. Clique na E2 de novo e, desta vez, <b>segure Shift</b> antes de clicar na E13.";
      return "Você selecionou <b>" + ev.rot + "</b>. Primeiro um clique na <b>E2</b>; depois, com <b>Shift</b> pressionado, um clique na <b>E13</b>.";
    },
    ok: () => "Perfeito. A barra de status mostra a <b>Soma: " + brl(somaVendas(VEND_SP)) + "</b>, o total vendido em São Paulo, sem nenhuma fórmula.",
    dicas: ["Clique na E2. Depois segure a tecla <b>Shift</b> (a seta grossa para cima, à esquerda do teclado) e clique na E13.", "A E13 está destacada: com Shift pressionado, clique nela."] },
  { txt: "Selecione a <b>linha 1 inteira</b> (os títulos) e deixe-a em <b>Itálico</b>, no botão <b><i>I</i></b>.", alvo: 'th[data-r="1"]',
    teste: (ev, j) => ev.tipo === "cmd" && ev.cmd === "ita" && naSP12(j) && (j.rotuloSel() === "A1:G1" || j.rotuloSel() === "A1:E1"),
    erro: (ev, j) => {
      if (ev.tipo === "cmd" && ev.cmd === "ita") { const r = j.rotuloSel(); j.desfazer(); return "O itálico foi para <b>" + r + "</b> (já desfiz). Primeiro selecione a linha 1: clique no <b>número 1</b>, à esquerda."; }
      if (ev.tipo === "cmd") return "Esse é outro botão. O Itálico é o <b><i>I</i></b>, no grupo Fonte, ao lado do N.";
      return null;
    },
    ok: () => "Selecionou a linha, clicou no botão: todos os títulos ficaram em itálico de uma vez.",
    dicas: ["Primeiro clique no número <b>1</b>, na lateral esquerda da grade. Depois clique no botão <b><i>I</i></b>.", "O número 1 está destacado. Depois dele, o botão <b><i>I</i></b> fica no grupo Fonte."] },
  { txt: "Selecione <b>juntos</b> os nomes (A2:A13) e as vendas (E2:E13): selecione uma área, segure <kbd>Ctrl</kbd> e selecione a outra.", alvo: "E2",
    teste: (ev, j) => ev.tipo === "sel" && naSP12(j) && selIgual(j, "A2:A13", "E2:E13"),
    erro: (ev, j) => {
      if (ev.tipo !== "sel") return null;
      if (!ev.extras.length) { if (ev.rot === "A2:A13" || ev.rot === "E2:E13" || ev.rot.length <= 3) return null; return "Você selecionou <b>" + ev.rot + "</b>. Comece por uma das áreas: A2:A13 ou E2:E13."; }
      return "Você juntou <b>" + ev.rot + "</b>. Se errou, clique fora (sem Ctrl) e comece de novo: primeiro A2:A13, depois <b>Ctrl</b> + arrastar de E2 até E13.";
    },
    ok: () => "Duas áreas, uma seleção. Repare que a barra de status ignora os nomes na Soma: ela só soma números.",
    dicas: ["Arraste de A2 até A13. Solte. Segure <b>Ctrl</b> e, sem soltar o Ctrl, arraste de E2 até E13.", "Se o Ctrl escapar no meio do caminho, a primeira área some. Recomece: A2:A13, depois Ctrl + E2:E13."] },
  { txt: "Selecione a <b>tabela inteira</b> com <kbd>Ctrl</kbd>+<kbd>A</kbd> (clique numa célula da tabela antes).", alvo: "A1",
    teste: (ev, j) => ev.tipo === "sel" && naSP12(j) && (ev.rot === "A1:E13" || ev.rot === "A1:G30"),
    erro: (ev) => (ev.tipo === "sel" && /:/.test(ev.rot) ? "Você selecionou <b>" + ev.rot + "</b>. Clique numa célula qualquer da tabela e aperte <b>Ctrl+A</b>." : null),
    ok: (j) => (j.rotuloSel() === "A1:E13" ? "Ctrl+A pegou a tabela: <b>A1:E13</b>. Apertando de novo, ele pega a planilha inteira." : "Você pegou a planilha inteira. Com um Ctrl+A só (a partir de uma célula da tabela), ele pega só a tabela: A1:E13."),
    dicas: ["Clique em qualquer célula com dados. Depois segure <b>Ctrl</b> e aperte <b>A</b>.", "O canto entre o A e o 1 também seleciona tudo, mas o treino aqui é o Ctrl+A."] },
];

function faseAprenda12() {
  montaAprenda({ titulo: "Selecionar", lead: "Clique, arrastar, Shift, Ctrl e Ctrl+A: as formas de dizer ao Excel <b>onde</b> você quer agir.", passos: PASSOS_12, opcoesJanela: { arquivo: ARQ_CADASTRO } });
}
function fasePratique12() {
  main.innerHTML = '<h1>Pratique junto</h1><p class="lead">Selecione do jeito pedido em cada tarefa. A tela confere e explica.</p><div id="t1"></div><div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ir para o desafio ▶</button></div>';
  tarefasGuiadas({ host: $("#t1"), tarefas: TAREFAS_12, opcoesJanela: OPC_12,
    aoTerminar: () => { concluiFase(1); return '<div class="fbk ok"><b>Você já seleciona como quem usa Excel todo dia! 🎉</b>Arrastar, Shift, Ctrl, linha inteira e Ctrl+A. Agora sem ajuda.</div>'; } });
  $("#seg").onclick = () => abrirFase(2);
}
function faseSozinho12() {
  main.innerHTML = '<h1>Agora sozinho</h1><p class="lead">Selecione na planilha abaixo e leia as respostas na <b>barra de status</b>.</p>' +
    '<div class="card"><div class="passo-n">Desafio</div><div class="qs"><div class="q" id="d1"></div><div class="q" id="d2"></div><div class="q" id="d3"></div></div></div>' +
    '<div id="jw" style="margin-top:14px"></div>' +
    '<div class="card" style="margin-top:16px"><div class="passo-n">Perguntas rápidas</div><div class="qs"><div class="q" id="c1"></div><div class="q" id="c2"></div><div class="q" id="c3"></div></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ver o resumo ▶</button></div>';
  new Janela($("#jw"), { interativo: true, ...OPC_12 });
  const sOsasco = somaVendas(VEND_OSASCO), media = (VEND_SP[0][4] + VEND_SP[8][4]) / 2;
  resposta($("#d1"), { enun: "<b>1.</b> Na aba <b>Osasco</b>, selecione todas as vendas. Qual <b>Soma</b> aparece na barra de status?", ph: "número",
    checar: (s) => { const n = lerNumero(s);
      if (n === sOsasco) return { ok: true, msg: "R$ " + brl(sOsasco) + " vendidos em Osasco." };
      if (n === somaVendas(VEND_SP)) return { ok: false, msg: "Esse é o total de <b>São Paulo</b>. Troque para a aba Osasco antes de selecionar." };
      return { ok: false, msg: "Na aba Osasco, selecione da E2 até a última venda (E9) e leia a Soma, no canto de baixo." }; } });
  resposta($("#d2"), { enun: "<b>2.</b> Na aba <b>São Paulo</b>, selecione <b>juntas</b> só as vendas da Ana Souza e da Patrícia Gomes. Qual é a <b>Média</b>?", ph: "número",
    checar: (s) => { const n = lerNumero(s);
      if (n === media) return { ok: true, msg: "Média de " + brl(media) + ". Clique numa, Ctrl + clique na outra: a barra de status faz a conta." };
      if (n === VEND_SP[0][4] + VEND_SP[8][4]) return { ok: false, msg: "Esse número é a <b>Soma</b>. A pergunta é a <b>Média</b>, que aparece ao lado." };
      return { ok: false, msg: "Clique na venda da Ana (E2), segure <b>Ctrl</b> e clique na venda da Patrícia. Depois leia a Média." }; } });
  resposta($("#d3"), { enun: "<b>3.</b> Na aba <b>Carapicuíba</b>, selecione a <b>coluna A inteira</b>. Qual <b>Contagem</b> aparece?", ph: "número",
    checar: (s) => { const n = lerNumero(s);
      if (n === VEND_CARAP.length + 1) return { ok: true, msg: "São " + (VEND_CARAP.length + 1) + ": os " + VEND_CARAP.length + " nomes e o título \"Vendedor\". A Contagem conta tudo o que não está vazio, texto também." };
      if (n === VEND_CARAP.length) return { ok: false, msg: "Quase! A Contagem também conta o título da coluna (A1)." };
      return { ok: false, msg: "Abra a aba Carapicuíba e clique na letra <b>A</b>, no topo. A Contagem aparece na barra de status." }; } });
  escolha($("#c1"), { enun: "Você precisa selecionar de <b>A1 até A500</b>. Qual é o jeito mais prático?", ops: ["Arrastar até lá embaixo", "Clicar na A1 e dar Shift + clique na A500", "Ctrl + clique em cada célula", "Apertar Ctrl+A"], certo: 1,
    okMsg: "Com Shift você não precisa arrastar por 500 linhas. No Excel de verdade, também dá para digitar <b>A1:A500</b> na Caixa de Nome.", ruimMsg: "Pense no que pega tudo o que está <b>entre</b> duas células, sem arrastar." });
  escolha($("#c2"), { enun: "Para que serve segurar <b>Ctrl</b> enquanto seleciona?", ops: ["Para selecionar a planilha toda", "Para juntar áreas que não estão lado a lado", "Para selecionar mais rápido em linha reta", "Para apagar a seleção"], certo: 1,
    okMsg: "Ctrl soma áreas separadas numa seleção só (como os nomes e as vendas).", ruimMsg: "Lembre do exemplo da coluna A com a coluna E, pulando o meio." });
  escolha($("#c3"), { enun: "Numa área selecionada, uma das células fica <b>branca</b>. O que ela é?", ops: ["Uma célula com erro", "Uma célula vazia", "A célula ativa: é nela que entra o que você digitar", "A última célula da área"], certo: 2,
    okMsg: "É a célula ativa. A Caixa de Nome mostra o endereço dela.", ruimMsg: "Olhe a Caixa de Nome enquanto seleciona: ela mostra o endereço dessa célula branca." });
  $("#seg").onclick = () => { concluiFase(2); abrirFase(3); };
}
function faseResumo12() {
  main.innerHTML = '<h1>Resumo da cápsula</h1><p class="lead">Selecionar é dizer ao Excel <b>onde</b> agir.</p><div class="resumo">' +
    '<div class="card"><h3>🖱️ Clicar e arrastar</h3>Para áreas pequenas e vizinhas. A célula branca é a <b>célula ativa</b>.</div>' +
    '<div class="card"><h3>⇧ Shift</h3>Clique na primeira, <b>Shift + clique</b> na última: pega tudo entre as duas. <kbd>Shift</kbd> + setas faz o mesmo pelo teclado.</div>' +
    '<div class="card"><h3>✚ Ctrl</h3>Segure <b>Ctrl</b> para juntar áreas que não estão lado a lado.</div>' +
    '<div class="card"><h3>↕ Linha e coluna</h3>Clique no <b>número</b> (linha) ou na <b>letra</b> (coluna).</div>' +
    '<div class="card"><h3>▦ Tudo</h3><kbd>Ctrl</kbd>+<kbd>A</kbd>: 1º a tabela, 2º a planilha inteira. O canto entre o A e o 1 também seleciona tudo.</div>' +
    '<div class="card"><h3>📊 Barra de status</h3>Selecionou números? Ela mostra <b>Média, Contagem e Soma</b> na hora.</div>' +
    '<div class="card"><h3>⚠️ Erros comuns</h3><ul><li>Soltar o Ctrl no meio e perder a primeira área.</li><li>Clicar sem Shift e trocar a seleção.</li><li>Começar a área no título sem querer.</li><li>Aplicar um comando antes de selecionar.</li></ul></div>' +
    '<div class="card"><h3>⌨️ Atalhos</h3><kbd>Shift</kbd>+clique · <kbd>Shift</kbd>+setas · <kbd>Ctrl</kbd>+clique · <kbd>Ctrl</kbd>+<kbd>A</kbd></div>' +
    '<div class="card"><h3>🔗 Ponte para o Excel de verdade</h3>No Excel online, digite <b>A1:A500</b> na Caixa de Nome e aperte Enter: ele seleciona as 500 células de uma vez.</div>' +
    '<div class="card"><h3>🟩 No Google Sheets é assim</h3>Igual: arrastar, Shift + clique, Ctrl + clique e Ctrl+A funcionam do mesmo jeito.</div>' +
    '</div><div class="card" style="margin-top:14px"><div class="passo-n">Próxima cápsula</div><div class="big" style="margin-top:4px">1.3 · Digitar, editar e desfazer</div><p class="hint" style="margin:4px 0 0">Enter, Tab, F2, Delete, Esc e o salva-vidas: Ctrl+Z.</p></div>';
  concluiFase(3);
}
iniciarCapsula([faseAprenda12, fasePratique12, faseSozinho12, faseResumo12]);
