// =====================================================================
//  Cápsula 1.3 · Digitar, editar e desfazer
// =====================================================================
// o arquivo desta cápsula tem um erro de digitação de propósito, para corrigir com F2
const ARQ_13 = comAjustes(ARQ_CADASTRO, { "São Paulo": { A10: "Patrícia Gmoes" }, Carapicuíba: { A7: "Renata Lpoes" } });
const OPC_13 = { arquivo: ARQ_13, editaveis: "todas" };
const norm = (s) => String(s == null ? "" : s).trim().replace(/\s+/g, " ").toLowerCase();

const PASSOS_13 = [
  { t: "Digitar é simples: <b>selecione a célula e escreva</b>. Enquanto você digita, o texto aparece na célula e também na <b>Barra de Fórmulas</b>. Mas ele só fica gravado quando você <b>confirma</b>.",
    anim: async (j) => { await j.clicar("A14"); j.balao("A14", "Linha 14: vendedora nova"); await j.w(1300); j.balao(null); await j.digitar("A14", "Sofia Martins"); j.balao("fb", "A Barra de Fórmulas acompanha o que você digita"); await j.w(2300); } },
  { t: "Para confirmar: <kbd>Enter</kbd> grava e <b>desce</b> uma célula; <kbd>Tab</kbd> grava e vai para a <b>direita</b>. Para preencher uma linha de cadastro, use Tab entre os campos e Enter no último: o Excel volta sozinho para o <b>começo da linha seguinte</b>.",
    anim: async (j) => { await j.clicar("A14"); await j.digitarTab("A14", "Sofia Martins"); await j.digitarTab("B14", "(11) 90000-0113"); await j.digitarTab("C14", "01001-000"); await j.digitar("D14", "02/01/2025"); await j.tecla("Enter ⏎", 500); j.gravarTexto("D14", "02/01/2025"); j.setSel("A15"); j.balao("A15", "Enter depois dos Tabs: começo da linha 15"); await j.w(2600); },
    fim: (j) => { j.gravarTexto("A14", "Sofia Martins"); j.gravarTexto("B14", "(11) 90000-0113"); j.gravarTexto("C14", "01001-000"); j.gravarTexto("D14", "02/01/2025"); j.hist = []; } },
  { t: "Cuidado: digitar numa célula que <b>já tem conteúdo</b> apaga tudo o que estava lá e começa do zero. Se isso acontecer e você ainda não confirmou, aperte <kbd>Esc</kbd>: o Excel desiste da digitação e o conteúdo antigo volta.",
    anim: async (j) => { await j.clicar("A10"); j.balao("A10", "Patrícia, com o sobrenome errado"); await j.w(1600); j.balao(null); await j.digitar("A10", "P", 200); j.balao("A10", "Digitou um \"P\": o nome inteiro sumiu!"); await j.w(2000); j.balao(null); await j.tecla("Esc", 600); j.render(); j.balao("A10", "<b>Esc</b>: voltou como estava"); await j.w(2000); } },
  { t: "Para <b>corrigir</b> sem redigitar tudo, entre na célula com <kbd>F2</kbd> (ou <b>dois cliques</b>). O cursor aparece no fim do texto e você mexe só no que precisa. Aqui: \"Gmoes\" vira \"Gomes\".",
    anim: async (j) => { await j.clicar("A10"); await j.editarAnim("A10", 4, "omes", 160); j.balao("A10", "Corrigido sem redigitar o nome"); await j.w(2200); },
    fim: (j) => { j.gravarTexto("A10", "Patrícia Gomes"); j.hist = []; } },
  { t: "<kbd>Delete</kbd> apaga o <b>conteúdo</b> de tudo o que estiver selecionado, de uma vez (a formatação continua na célula). Aqui: os dados do Lucas Ferreira, que saiu da empresa. Já o <kbd>Backspace</kbd> limpa só a célula ativa e deixa você digitando nela.",
    anim: async (j) => { await j.arrastar("B9", "E9"); await j.atalho("Delete", "Delete", false, false, 700); j.balao("E9", "Quatro células limpas com uma tecla"); await j.w(2400); },
    fim: (j) => { j.setSel("B9", "E9"); j.apagarSel(); } },
  { t: "Apagou o que não devia? <kbd>Ctrl</kbd>+<kbd>Z</kbd> <b>desfaz</b> a última ação (e a anterior, e a anterior…). Mudou de ideia? <kbd>Ctrl</kbd>+<kbd>Y</kbd> <b>refaz</b>. Os mesmos comandos estão nos botões ↶ e ↷, no canto esquerdo da Faixa de Opções.",
    anim: async (j) => { j.balao("E9", "Os dados do Lucas foram apagados…"); await j.w(1600); j.balao(null); await j.atalho("Ctrl + Z", "z", true, false, 800); j.balao("E9", "<b>Ctrl+Z</b>: voltou!"); await j.w(1800); j.balao(null); await j.atalho("Ctrl + Y", "y", true, false, 800); j.balao("E9", "<b>Ctrl+Y</b>: apagou de novo"); await j.w(1800); j.balao(null); j.spot('[data-grp="Desfazer"]', 3); await j.w(800); j.spot(null); await j.clicar('[data-cmd="desfazer"]'); j.desfazer(); j.balao('[data-cmd="desfazer"]', "O botão ↶ faz o mesmo que Ctrl+Z"); await j.w(2400); } },
  { t: "Resumindo: <b>Enter</b> grava e desce, <b>Tab</b> grava e vai para a direita, <b>Esc</b> desiste antes de gravar, <b>F2</b> corrige sem redigitar, <b>Delete</b> limpa a seleção e <b>Ctrl+Z</b> é o seu salva-vidas.",
    anim: async (j) => { j.spot('[data-grp="Desfazer"]', 3); await j.w(1500); j.spot(null); } },
];

const naSP13 = (j) => j.ativa === "São Paulo";
const TAREFAS_13 = [
  { txt: "Cadastre a vendedora nova: clique na <b>A14</b>, digite <b>Sofia Martins</b> e aperte <kbd>Tab</kbd>.", alvo: "A14",
    teste: (ev, j) => ev.tipo === "edit" && naSP13(j) && ev.a === "A14" && norm(ev.texto) === "sofia martins",
    erro: (ev) => {
      if (ev.tipo !== "edit") return null;
      if (ev.a === "A14") return "A A14 ficou com <b>" + (ev.texto || "(vazio)") + "</b>. Clique nela de novo e digite exatamente <b>Sofia Martins</b>.";
      return "Você digitou na <b>" + ev.a + "</b>. Aperte <kbd>Ctrl</kbd>+<kbd>Z</kbd> para desfazer e depois clique na <b>A14</b>.";
    },
    ok: () => "Gravado! O Tab confirmou e levou você para a B14, pronta para o telefone.",
    dicas: ["A A14 é a primeira célula vazia da coluna A, logo abaixo do Eduardo Pires.", "Clique na A14 (destacada), digite Sofia Martins e aperte Tab."] },
  { txt: "Continue com <kbd>Tab</kbd> entre os campos: telefone <b>(11) 90000-0113</b>, CEP <b>01001-000</b> e admissão <b>02/01/2025</b>. No último, aperte <kbd>Enter</kbd>.", alvo: "B14",
    teste: (ev, j) => ev.tipo === "edit" && naSP13(j) && ev.a === "D14" && ["B14", "C14", "D14"].every((a) => j.valor(a) !== ""),
    erro: (ev, j) => {
      if (ev.tipo !== "edit") return null;
      if (["B14", "C14", "D14"].includes(ev.a)) { if (ev.a === "D14") return "Ainda falta preencher " + ["B14", "C14"].filter((a) => j.valor(a) === "").join(" e ") + "."; return null; }
      return "Você digitou na <b>" + ev.a + "</b>, fora da linha 14. <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.";
    },
    ok: () => "Linha completa. Repare: o Enter levou você para a <b>A15</b>, o começo da próxima linha. E a data ficou à direita: o Excel entendeu que é uma data (assunto da próxima cápsula).",
    dicas: ["Telefone na B14, Tab, CEP na C14, Tab, data na D14 e Enter.", "Se cair na célula errada, clique na certa e continue."] },
  { txt: "O nome da Patrícia está errado (<b>Gmoes</b>). Corrija para <b>Gomes</b> com <kbd>F2</kbd> ou <b>dois cliques</b>, sem apagar o nome inteiro.", alvo: "A10",
    teste: (ev, j) => ev.tipo === "edit" && naSP13(j) && ev.a === "A10" && norm(ev.texto) === "patrícia gomes",
    erro: (ev) => {
      if (ev.tipo === "edit" && ev.a === "A10") return "A A10 ficou <b>" + (ev.texto || "(vazia)") + "</b>. Aperte <kbd>Ctrl</kbd>+<kbd>Z</kbd> e tente de novo: F2, apague só as letras erradas e escreva o certo.";
      if (ev.tipo === "edit") return "Você mexeu na <b>" + ev.a + "</b>. <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz. A Patrícia está na <b>A10</b>.";
      return null;
    },
    ok: (j, ev) => "Corrigido: <b>Patrícia Gomes</b>. Com o F2 você só mexe no pedaço errado, o que faz muita diferença em textos compridos.",
    dicas: ["Selecione a A10 e aperte F2. O cursor vai para o fim: use Backspace para apagar \"moes\" e digite \"omes\". Enter.", "Dois cliques na A10 também funcionam. Ela está destacada."] },
  { txt: "Clique na <b>B2</b>, comece a digitar um telefone qualquer e, <b>antes de apertar Enter</b>, desista com <kbd>Esc</kbd>.", alvo: "B2",
    teste: (ev, j) => ev.tipo === "cancelar" && naSP13(j) && ev.a === "B2",
    erro: (ev) => {
      if (ev.tipo === "edit" && ev.a === "B2") return "Você confirmou, e o telefone da Ana mudou. Aperte <kbd>Ctrl</kbd>+<kbd>Z</kbd> para voltar e repita, desta vez com <b>Esc</b> antes do Enter.";
      if (ev.tipo === "cancelar") return "Esc funcionou, mas na <b>" + ev.a + "</b>. O pedido é na <b>B2</b>.";
      return null;
    },
    ok: () => "O telefone da Ana continua lá, intacto. Esc é o \"deixa pra lá\" antes de confirmar.",
    dicas: ["Clique na B2, digite qualquer número e aperte Esc (canto de cima, à esquerda do teclado).", "Não aperte Enter nem Tab: eles confirmam."] },
  { txt: "Apague a venda do <b>Lucas Ferreira</b> (E9) com <kbd>Delete</kbd>.", alvo: "E9",
    teste: (ev, j) => ev.tipo === "apagar" && naSP13(j) && ev.apagadas.includes("E9"),
    erro: (ev) => (ev.tipo === "apagar" ? "Você apagou <b>" + ev.rot + "</b>. <kbd>Ctrl</kbd>+<kbd>Z</kbd> para voltar; depois selecione a <b>E9</b> e aperte Delete." : null),
    ok: () => "Apagado. A E9 ficou vazia.",
    dicas: ["Clique na E9 e aperte a tecla Delete (às vezes escrita Del).", "A E9 está destacada."] },
  { txt: "Ops, foi engano! Desfaça com <kbd>Ctrl</kbd>+<kbd>Z</kbd> (ou o botão ↶) para a venda do Lucas voltar.", alvo: '[data-cmd="desfazer"]',
    teste: (ev, j) => ev.tipo === "desfazer" && naSP13(j) && j.valor("E9") === VEND_SP[7][4],
    erro: (ev, j) => (ev.tipo === "desfazer" ? "Desfez outra coisa. Continue apertando <kbd>Ctrl</kbd>+<kbd>Z</kbd> até a venda da E9 voltar." : null),
    ok: () => "Voltou: " + VEND_SP[7][4].toLocaleString("pt-BR") + ". Ctrl+Z desfaz quase tudo no Excel: digitação, exclusão, formatação…",
    dicas: ["Segure Ctrl e aperte Z.", "Ou clique no botão ↶ (Desfazer), no canto esquerdo da Faixa de Opções."] },
];

// componente: "Conferir" que olha o estado da planilha
function conferir(box, { enun, itens, j }) {
  box.innerHTML = '<div class="enun">' + enun + '</div><ol class="tarefas" style="margin:8px 0">' + itens.map((i) => "<li>" + i.txt + "</li>").join("") + '</ol><div class="row"><button class="btn pri">Conferir</button></div><div class="out"></div>';
  $(".btn", box).onclick = () => {
    const res = itens.map((i) => i.ok(j())), todos = res.every((r) => r === true);
    $$(".tarefas li", box).forEach((li, k) => (li.className = res[k] === true ? "ok" : ""));
    $(".out", box).innerHTML = todos ? '<div class="fbk ok"><b>Tudo certo! ✅</b>Cadastro atualizado.</div>' : '<div class="fbk bad"><b>Ainda não.</b>' + res.filter((r) => r !== true).join("<br>") + "</div>";
  };
}

function faseAprenda13() {
  montaAprenda({ titulo: "Digitar, editar e desfazer", lead: "Como entrar com dados, corrigir sem redigitar, apagar e voltar atrás quando algo dá errado.", passos: PASSOS_13, opcoesJanela: OPC_13 });
}
function fasePratique13() {
  main.innerHTML = '<h1>Pratique junto</h1><p class="lead">Agora você digita de verdade. Errou? Ctrl+Z.</p><div id="t1"></div><div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ir para o desafio ▶</button></div>';
  tarefasGuiadas({ host: $("#t1"), tarefas: TAREFAS_13, opcoesJanela: OPC_13,
    aoTerminar: () => { concluiFase(1); return '<div class="fbk ok"><b>Você já cuida de um cadastro! 🎉</b>Digitar com Tab e Enter, corrigir com F2, desistir com Esc, apagar com Delete e desfazer com Ctrl+Z.</div>'; } });
  $("#seg").onclick = () => abrirFase(2);
}
function faseSozinho13() {
  main.innerHTML = '<h1>Agora sozinho</h1><p class="lead">Atualize o cadastro de <b>Carapicuíba</b> e clique em Conferir.</p>' +
    '<div class="card"><div class="passo-n">Desafio</div><div class="q" id="d1"></div></div>' +
    '<div id="jw" style="margin-top:14px"></div>' +
    '<div class="card" style="margin-top:16px"><div class="passo-n">Perguntas rápidas</div><div class="qs"><div class="q" id="c1"></div><div class="q" id="c2"></div><div class="q" id="c3"></div></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ver o resumo ▶</button></div>';
  const jw = new Janela($("#jw"), { interativo: true, ...OPC_13 });
  const fc = (a) => { const f = jw.folhas["Carapicuíba"], r = f.raw[a]; return r === undefined ? "" : typeof r === "number" ? r : String(r).replace(/^'/, ""); };
  conferir($("#d1"), { enun: "Na aba <b>Carapicuíba</b>:", j: () => jw, itens: [
    { txt: "Cadastre na linha 8: <b>Hugo Prado</b>, telefone <b>(11) 90000-0207</b>, CEP <b>06320-000</b>, admissão <b>15/01/2025</b>.",
      ok: () => { const falta = []; if (norm(fc("A8")) !== "hugo prado") falta.push("nome (A8)"); if (norm(fc("B8")) !== "(11) 90000-0207") falta.push("telefone (B8)"); if (norm(fc("C8")) !== "06320-000") falta.push("CEP (C8)"); if (fc("D8") !== serialDeData(15, 1, 2025)) falta.push("admissão (D8)"); return falta.length ? "Hugo Prado: confira " + falta.join(", ") + "." : true; } },
    { txt: "Corrija o sobrenome da <b>Renata Lpoes</b> para <b>Lopes</b>.", ok: () => (norm(fc("A7")) === "renata lopes" ? true : "A Renata (A7) ainda está como <b>" + (fc("A7") || "(vazio)") + "</b>.") },
    { txt: "A Aline Castro trocou de número e ainda não passou o novo: <b>apague</b> o telefone dela.", ok: () => (fc("B5") === "" ? true : "O telefone da Aline (B5) ainda está lá.") },
    { txt: "Não mexa em mais nada: os outros vendedores continuam iguais.", ok: () => { const mudou = VEND_CARAP.some((v, i) => { const r = i + 2; return (i !== 3 && norm(fc("B" + r)) !== norm(v[1])) || norm(fc("C" + r)) !== norm(v[2]) || fc("E" + r) !== v[4] || (i < 5 && norm(fc("A" + r)) !== norm(v[0])); }); return mudou ? "Algum dado dos outros vendedores mudou. Use Ctrl+Z para voltar o que não devia." : true; } },
  ] });
  escolha($("#c1"), { enun: "Você digitou errado e <b>ainda não</b> apertou Enter. O mais rápido é:", ops: ["Apertar Esc", "Apertar Delete", "Fechar o arquivo", "Apertar Tab"], certo: 0,
    okMsg: "Esc desiste da digitação e o conteúdo antigo volta.", ruimMsg: "Antes de confirmar, existe uma tecla que simplesmente desiste." });
  escolha($("#c2"), { enun: "Para trocar <b>uma letra</b> num texto comprido, sem redigitar tudo:", ops: ["Digitar o texto inteiro de novo", "Selecionar a célula e apertar F2", "Apertar Delete", "Apertar Ctrl+A"], certo: 1,
    okMsg: "F2 (ou dois cliques) coloca o cursor dentro da célula.", ruimMsg: "Digitar direto na célula substitui tudo. Qual tecla entra na célula sem apagar?" });
  escolha($("#c3"), { enun: "Você apagou uma coluna inteira de dados sem querer. E agora?", ops: ["Redigitar tudo", "Ctrl+Y", "Ctrl+Z", "Esc"], certo: 2,
    okMsg: "Ctrl+Z desfaz. E dá para apertar várias vezes para voltar vários passos.", ruimMsg: "Ctrl+Y refaz; Esc só serve antes de confirmar. Qual desfaz?" });
  $("#seg").onclick = () => { concluiFase(2); abrirFase(3); };
}
function faseResumo13() {
  main.innerHTML = '<h1>Resumo da cápsula</h1><p class="lead">As teclas para entrar com dados e corrigir.</p><div class="resumo">' +
    '<div class="card"><h3>⏎ Enter e Tab</h3><b>Enter</b> grava e desce; <b>Tab</b> grava e vai para a direita. Depois de uma sequência de Tabs, o Enter volta para o começo da próxima linha.</div>' +
    '<div class="card"><h3>✋ Esc</h3>Desiste do que está digitando <b>antes</b> de confirmar. O conteúdo antigo volta.</div>' +
    '<div class="card"><h3>✏️ F2 (ou dois cliques)</h3>Entra na célula para corrigir só um pedaço, sem redigitar.</div>' +
    '<div class="card"><h3>⌫ Delete e Backspace</h3><b>Delete</b> limpa o conteúdo de toda a seleção. <b>Backspace</b> limpa a célula ativa e deixa você digitando.</div>' +
    '<div class="card"><h3>↶ Ctrl+Z e Ctrl+Y</h3><b>Ctrl+Z</b> desfaz (várias vezes, se precisar); <b>Ctrl+Y</b> refaz. Também nos botões ↶ ↷.</div>' +
    '<div class="card"><h3>⚠️ Erros comuns</h3><ul><li>Digitar por cima e perder o conteúdo antigo.</li><li>Apertar Delete com a área errada selecionada.</li><li>Achar que Esc desfaz depois do Enter (aí é Ctrl+Z).</li></ul></div>' +
    '<div class="card"><h3>⌨️ Atalhos</h3><kbd>Enter</kbd> · <kbd>Tab</kbd> · <kbd>Esc</kbd> · <kbd>F2</kbd> · <kbd>Delete</kbd> · <kbd>Ctrl</kbd>+<kbd>Z</kbd> · <kbd>Ctrl</kbd>+<kbd>Y</kbd></div>' +
    '<div class="card"><h3>🔗 Ponte para o Excel de verdade</h3>Em notebooks, o F2 às vezes controla o brilho da tela: aí é <kbd>Fn</kbd>+<kbd>F2</kbd>. Ou use os dois cliques.</div>' +
    '<div class="card"><h3>🟩 No Google Sheets é assim</h3>As mesmas teclas: Enter, Tab, Esc, F2, Delete e Ctrl+Z / Ctrl+Y.</div>' +
    '</div><div class="card" style="margin-top:14px"><div class="passo-n">Próxima cápsula</div><div class="big" style="margin-top:4px">1.4 · Tipos de dado</div><p class="hint" style="margin:4px 0 0">Por que o zero do CEP some, por que a data foi para a direita e como saber o que o Excel entendeu.</p></div>';
  concluiFase(3);
}
iniciarCapsula([faseAprenda13, fasePratique13, faseSozinho13, faseResumo13]);
