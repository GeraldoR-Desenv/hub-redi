// =====================================================================
//  Cápsula 1.1 · Linhas, colunas e endereços
// =====================================================================
const PASSOS_11 = [
  { t: "Bem-vindo ao Módulo 1! Agora vamos <b>andar pela planilha</b>. Este é o arquivo <b>Cadastro de vendedores</b>: uma aba por cidade, com nome, telefone, CEP, data de admissão e vendas de cada pessoa. Lembra da cápsula 0.3? As <b>colunas</b> são letras e as <b>linhas</b> são números.",
    anim: async (j) => { j.spot("grade"); await j.moverCursor('th[data-c="C"]'); j.balao('th[data-c="C"]', "Coluna <b>C</b>: os CEPs"); await j.w(1800); j.balao(null); await j.moverCursor('th[data-r="4"]'); j.balao('th[data-r="4"]', "Linha <b>4</b>: tudo da Júlia"); await j.w(1900); } },
  { t: "Cada célula tem um <span class='dest'>endereço</span>: a <b>letra da coluna</b> seguida do <b>número da linha</b>. O telefone da Júlia está na coluna B, linha 4: endereço <b>B4</b>. A ordem importa: é sempre <b>letra primeiro</b>. \"4B\" não existe para o Excel.",
    anim: async (j) => { await j.clicar("B4"); j.balao("B4", "Coluna <b>B</b> + linha <b>4</b> = <b>B4</b>"); await j.w(2200); j.balao(null); j.spot("nb"); j.balao("nb", "A Caixa de Nome confirma: <b>B4</b>"); await j.w(2200); },
    fim: (j) => j.setSel("B4") },
  { t: "Treino de leitura: onde está o <b>CEP do Marcos Rocha</b>? Ache a linha do Marcos (linha 3) e a coluna do CEP (coluna C). Cruzando as duas: <b>C3</b>.",
    anim: async (j) => { await j.moverCursor("A3"); j.balao("A3", "Marcos está na linha <b>3</b>"); await j.w(1700); j.balao(null); await j.moverCursor('th[data-c="C"]'); j.balao('th[data-c="C"]', "CEP fica na coluna <b>C</b>"); await j.w(1700); j.balao(null); await j.clicar("C3"); j.balao("C3", "Cruzamento: <b>C3</b>"); await j.w(2000); },
    fim: (j) => j.setSel("C3") },
  { t: "Clicando na <b>letra</b> lá em cima, você seleciona a <span class='dest'>coluna inteira</span> (todos os telefones, por exemplo). Clicando no <b>número</b> à esquerda, seleciona a <span class='dest'>linha inteira</span> (tudo de uma pessoa).",
    anim: async (j) => { await j.moverCursor('th[data-c="B"]'); j.anel(); j.setSel("B1", "B" + j.nlin); j.balao('th[data-c="B"]', "Coluna B inteira"); await j.w(2200); j.balao(null); await j.moverCursor('th[data-r="6"]'); j.anel(); j.setSel("A6", "G6"); j.balao('th[data-r="6"]', "Linha 6 inteira: Beatriz"); await j.w(2200); } },
  { t: "E até onde vai uma planilha? São <b>1.048.576 linhas</b> e <b>16.384 colunas</b>. Depois da coluna Z, as letras dobram: <b>AA, AB, AC…</b>; depois de ZZ, vem AAA… A última célula de todas é a <b>XFD1048576</b>. Aqui no treino a grade é menor, mas a lógica é a mesma.",
    anim: async (j) => { j.spot("grade"); await j.moverCursor('th[data-c="G"]'); j.balao('th[data-c="G"]', "Depois de Z vem <b>AA</b>, AB…"); await j.w(2600); } },
  { t: "Para ir direto a uma célula, use a <span class='dest'>Caixa de Nome</span> como um GPS: clique nela, digite o endereço e aperte <kbd>Enter</kbd>. Vamos até <b>A13</b>, o último vendedor de São Paulo.",
    anim: async (j) => { j.spot("nb"); await j.irParaAnim("A13"); j.spot(null); j.balao("A13", "Chegamos: <b>A13</b>, Eduardo Pires"); await j.w(2200); j.balao(null); await j.irParaAnim("E25"); j.balao("E25", "E até uma célula vazia lá embaixo: <b>E25</b>"); await j.w(2200); },
    fim: (j) => j.setSel("A1") },
  { t: "Lembra da cápsula 0.2? Cada aba tem a sua grade. A <b>B4 da aba São Paulo</b> é o telefone da Júlia; a <b>B4 da aba Osasco</b> é o telefone do Paulo. Por isso o endereço completo inclui a aba. Nas fórmulas, o Excel escreve assim: <code>Osasco!B4</code>.",
    anim: async (j) => { await j.clicar("B4"); j.balao("B4", "São Paulo!B4: Júlia"); await j.w(2000); j.balao(null); await j.clicar('[data-aba="Osasco"]'); await j.clicar("B4"); j.balao("B4", "<code>Osasco!B4</code>: Paulo"); await j.w(2400); } },
  { t: "Resumindo: <b>endereço = letra da coluna + número da linha</b> (C3, nunca 3C). Clique na letra ou no número para pegar a coluna ou a linha inteira. E a <b>Caixa de Nome</b> leva você direto a qualquer célula. Agora é a sua vez!",
    anim: async (j) => { j.spot("nb"); await j.w(1300); j.spot('th[data-c="C"]', 2); await j.w(1300); j.spot(null); } },
];

const naSP = (j) => j.ativa === "São Paulo";
const nomeNaLinha = (j, a) => { const r = partes(a)[1]; const v = j.valor("A" + r); return v === "" ? "" : v; };
const TAREFAS_11 = [
  { txt: "Clique na célula <b>C5</b>.", alvo: "C5",
    teste: (ev, j) => ev.tipo === "sel" && naSP(j) && rotulo(ev.a, ev.b) === "C5",
    erro: (ev, j) => {
      if (ev.tipo !== "sel") return null;
      const r = rotulo(ev.a, ev.b);
      if (r === "E3") return "Você clicou em <b>E3</b>, ou seja, leu o endereço ao contrário. Primeiro a <b>coluna C</b>, depois a <b>linha 5</b>.";
      return "Você clicou em <b>" + r + "</b>. Procure a coluna <b>C</b> (lá em cima) e desça até a linha <b>5</b> (à esquerda).";
    },
    ok: () => "Isso! C5 é o CEP do Rafael Costa. A Caixa de Nome mostra <b>C5</b>.",
    dicas: ["Ache a letra C no topo da grade e o número 5 na lateral esquerda.", "É a célula destacada."] },
  { txt: "Clique na célula com a <b>data de admissão da Camila Ribeiro</b>.", alvo: celulaDe(VEND_SP, "Camila Ribeiro", "D"),
    teste: (ev, j) => ev.tipo === "sel" && naSP(j) && rotulo(ev.a, ev.b) === celulaDe(VEND_SP, "Camila Ribeiro", "D"),
    erro: (ev, j) => {
      if (ev.tipo !== "sel") return null;
      const r = rotulo(ev.a, ev.b), certa = celulaDe(VEND_SP, "Camila Ribeiro", "D");
      if (r.includes(":")) return "Clique numa célula só.";
      const [c, l] = partes(r), [cc, lc] = partes(certa);
      if (l === lc) return "Linha certa (a da Camila)! Mas a data de admissão fica na coluna <b>D</b>.";
      if (c === cc) return "Coluna certa (Admissão)! Mas essa linha é de " + (nomeNaLinha(j, r) || "ninguém") + ". Ache a linha da Camila.";
      return "Você clicou em <b>" + r + "</b>. Ache a linha da Camila (coluna A) e a coluna Admissão (D), e cruze as duas.";
    },
    ok: () => "Certo: <b>" + celulaDe(VEND_SP, "Camila Ribeiro", "D") + "</b>. Você cruzou a linha da pessoa com a coluna da informação. É assim que se lê qualquer tabela.",
    dicas: ["Primeiro ache a Camila na coluna A. Depois vá para a direita até a coluna Admissão.", "É a célula destacada."] },
  { txt: "Selecione a <b>coluna inteira</b> das vendas.", alvo: 'th[data-c="E"]',
    teste: (ev, j) => ev.tipo === "sel" && naSP(j) && rotulo(ev.a, ev.b) === "E1:E" + j.nlin,
    erro: (ev, j) => {
      if (ev.tipo !== "sel") return null;
      const r = rotulo(ev.a, ev.b);
      if (/^E\d+:E\d+$/.test(r)) return "Você arrastou pela coluna E. Funciona para um pedaço, mas para pegar a coluna <b>inteira</b> é só clicar na letra <b>E</b> lá em cima.";
      if (/^A\d+:G\d+$/.test(r)) return "Isso selecionou uma <b>linha</b> inteira. Para a coluna, clique na <b>letra</b>, no topo da grade.";
      return "Clique na <b>letra</b> da coluna de vendas, no topo da grade.";
    },
    ok: (j) => "Coluna E inteira selecionada! Olhe a barra de status: ela somou as vendas de São Paulo sem nenhuma fórmula.",
    dicas: ["As letras ficam na faixa cinza, no topo da grade.", "Clique na letra <b>E</b> destacada."] },
  { txt: "Use a <b>Caixa de Nome</b> para ir direto até a célula <b>E20</b>: clique nela, digite e aperte <kbd>Enter</kbd>.", alvo: "nb",
    teste: (ev) => ev.tipo === "irpara" && ev.a === "E20",
    erro: (ev) => {
      if (ev.tipo === "irpara-erro") return "A Caixa de Nome não entendeu: " + ev.msg;
      if (ev.tipo === "irpara") return "Você foi para <b>" + ev.a + "</b>. O pedido é <b>E20</b>.";
      if (ev.tipo === "sel" && rotulo(ev.a, ev.b) === "E20") return "Chegou lá rolando e clicando! Funciona, mas o treino aqui é usar a <b>Caixa de Nome</b>: clique nela, digite E20 e Enter.";
      return null;
    },
    ok: () => "Pronto: você saltou direto para E20, sem rolar nada. Em planilhas com milhares de linhas, isso economiza muito tempo.",
    dicas: ["A Caixa de Nome fica à esquerda do <b>fx</b>, acima da grade. Clique nela.", "Clique na Caixa de Nome, apague o que estiver escrito, digite <b>E20</b> e aperte Enter."] },
  { txt: "Abra a aba <b>Osasco</b> e clique no <b>CEP da Mariana Teles</b>.", alvo: '[data-aba="Osasco"]',
    teste: (ev, j) => ev.tipo === "sel" && j.ativa === "Osasco" && rotulo(ev.a, ev.b) === celulaDe(VEND_OSASCO, "Mariana Teles", "C"),
    erro: (ev, j) => {
      if (ev.tipo !== "sel") return null;
      if (j.ativa !== "Osasco") return "Você está na aba <b>" + j.ativa + "</b>. A Mariana trabalha em Osasco: abra essa aba, lá embaixo.";
      return "Você clicou em <b>" + rotulo(ev.a, ev.b) + "</b>. Ache a linha da Mariana e a coluna do CEP (C).";
    },
    ok: () => "Isso: <code>Osasco!" + celulaDe(VEND_OSASCO, "Mariana Teles", "C") + "</code>. Endereço completo: aba + célula.",
    dicas: ["Primeiro clique na aba Osasco, lá embaixo.", "Na aba Osasco, a Mariana está na coluna A. O CEP fica na coluna C."] },
];

function faseAprenda11() {
  montaAprenda({ titulo: "Linhas, colunas e endereços", lead: "Como o Excel dá um endereço a cada célula, como ler uma tabela cruzando linha e coluna e como ir direto a qualquer lugar da planilha.", passos: PASSOS_11, opcoesJanela: { arquivo: ARQ_CADASTRO } });
}
function fasePratique11() {
  main.innerHTML = '<h1>Pratique junto</h1><p class="lead">Ache células pelo endereço e pelo conteúdo, pegue uma coluna inteira e use a Caixa de Nome como GPS.</p><div id="t1"></div><div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ir para o desafio ▶</button></div>';
  tarefasGuiadas({ host: $("#t1"), tarefas: TAREFAS_11, opcoesJanela: { arquivo: ARQ_CADASTRO },
    aoTerminar: () => { concluiFase(1); return '<div class="fbk ok"><b>Você já se localiza na planilha! 🎉</b>Endereços, cruzamento de linha e coluna, coluna inteira, Caixa de Nome e abas. Agora sem ajuda.</div>'; } });
  $("#seg").onclick = () => abrirFase(2);
}
function faseSozinho11() {
  main.innerHTML = '<h1>Agora sozinho</h1><p class="lead">Use a planilha logo abaixo para descobrir as respostas.</p>' +
    '<div class="card"><div class="passo-n">Desafio</div><div class="qs"><div class="q" id="d1"></div><div class="q" id="d2"></div><div class="q" id="d3"></div></div></div>' +
    '<div id="jw" style="margin-top:14px"></div>' +
    '<div class="card" style="margin-top:16px"><div class="passo-n">Perguntas rápidas</div><div class="qs"><div class="q" id="c1"></div><div class="q" id="c2"></div><div class="q" id="c3"></div></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ver o resumo ▶</button></div>';
  new Janela($("#jw"), { interativo: true, arquivo: ARQ_CADASTRO });
  const end = (s) => s.toUpperCase().replace(/\s/g, "");
  const certaD1 = celulaDe(VEND_CARAP, "Aline Castro", "B");
  resposta($("#d1"), { enun: "<b>1.</b> Qual é o <b>endereço</b> da célula com o telefone da <b>Aline Castro</b> (aba Carapicuíba)?", ph: "ex.: A1",
    checar: (s) => { const t = end(s);
      if (t === certaD1) return { ok: true, msg: "Coluna B (Telefone), linha da Aline. Endereço completo: <code>Carapicuíba!" + certaD1 + "</code>." };
      if (t === certaD1.slice(1) + "B") return { ok: false, msg: "Os pedaços estão certos, mas a ordem não: primeiro a <b>letra</b>, depois o número." };
      if (/^B\d+$/.test(t)) return { ok: false, msg: "Coluna certa! Mas confira a linha: a Aline está na aba <b>Carapicuíba</b>." };
      return { ok: false, msg: "Abra a aba Carapicuíba, ache a Aline e clique no telefone dela: a Caixa de Nome mostra o endereço." }; } });
  resposta($("#d2"), { enun: "<b>2.</b> Na aba <b>São Paulo</b>, de quem é a linha <b>11</b>?", ph: "nome",
    checar: (s) => { const t = s.toLowerCase().trim(), certo = VEND_SP[9][0].toLowerCase();
      if (t && certo.startsWith(t.split(" ")[0]) && t.length >= 4) return { ok: true, msg: VEND_SP[9][0] + ". Lembre: a linha 1 é o cabeçalho, então a linha 11 é o 10º vendedor." };
      return { ok: false, msg: "Olhe o número <b>11</b> na lateral esquerda da aba São Paulo e leia o nome na coluna A dessa linha." }; } });
  const certaD3 = celulaDe(VEND_OSASCO, "Simone Barros", "E");
  resposta($("#d3"), { enun: "<b>3.</b> Use a Caixa de Nome para ir até a célula <b>" + certaD3 + "</b> da aba <b>Osasco</b>. Que valor está lá?", ph: "número",
    checar: (s) => { const n = lerNumero(s), certo = VEND_OSASCO[3][4];
      if (n === certo) return { ok: true, msg: "Vendas da Simone Barros: " + "R$ " + certo.toLocaleString("pt-BR") + "." };
      if (VEND_SP.some((v) => v[4] === n)) return { ok: false, msg: "Esse valor é da aba <b>São Paulo</b>. Troque para Osasco antes de usar a Caixa de Nome." };
      return { ok: false, msg: "Abra a aba Osasco, clique na Caixa de Nome, digite " + certaD3 + " e aperte Enter. Depois leia o valor da célula." }; } });
  escolha($("#c1"), { enun: "Qual destes endereços está escrito do jeito certo?", ops: ["5C", "C5", "C-5", "5-C"], certo: 1,
    okMsg: "Letra da coluna + número da linha, juntinhos: C5.", ruimMsg: "Lembre: primeiro a letra, depois o número, sem nada no meio." });
  escolha($("#c2"), { enun: "Numa planilha, qual coluna vem logo depois da <b>Z</b>?", ops: ["ZA", "AA", "Z1", "Não existe: Z é a última"], certo: 1,
    okMsg: "Depois de Z, as letras dobram: AA, AB, AC… e assim até XFD, a coluna 16.384.", ruimMsg: "Pense como num hodômetro: depois de Z, volta para A com mais uma letra na frente." });
  escolha($("#c3"), { enun: "A célula <b>B4</b> da aba São Paulo e a <b>B4</b> da aba Osasco são…", ops: ["A mesma célula", "Células diferentes, cada uma na sua aba", "Uma cópia uma da outra", "Erro: não pode haver duas B4"], certo: 1,
    okMsg: "Cada aba tem a sua grade inteira. Por isso o endereço completo é aba + célula: <code>Osasco!B4</code>.", ruimMsg: "Lembre da cápsula 0.2: cada aba é uma folha diferente do caderno." });
  $("#seg").onclick = () => { concluiFase(2); abrirFase(3); };
}
function faseResumo11() {
  main.innerHTML = '<h1>Resumo da cápsula</h1><p class="lead">Como se localizar em qualquer planilha.</p><div class="resumo">' +
    '<div class="card"><h3>📍 Endereço</h3>Letra da coluna + número da linha: <code>C3</code>. Sempre a <b>letra primeiro</b>.</div>' +
    '<div class="card"><h3>✚ Ler uma tabela</h3>Ache a <b>linha</b> da pessoa e a <b>coluna</b> da informação: o cruzamento é a célula que você procura.</div>' +
    '<div class="card"><h3>↕ Coluna e linha inteiras</h3>Clique na <b>letra</b> (coluna) ou no <b>número</b> (linha) dos cabeçalhos da grade.</div>' +
    '<div class="card"><h3>📏 Tamanho</h3>1.048.576 linhas e 16.384 colunas. Depois de Z vem AA, AB…; a última célula é a XFD1048576.</div>' +
    '<div class="card"><h3>🧭 Caixa de Nome como GPS</h3>Clique nela, digite o endereço e <kbd>Enter</kbd>: você vai direto até a célula.</div>' +
    '<div class="card"><h3>📑 Aba + célula</h3>Cada aba tem sua grade. Endereço completo: <code>Osasco!B4</code>, que é como as fórmulas escrevem.</div>' +
    '<div class="card"><h3>⚠️ Erros comuns</h3><ul><li>Inverter o endereço (4C em vez de C4).</li><li>Achar a linha certa e errar a coluna (ou o contrário).</li><li>Procurar o dado na aba errada.</li><li>Arrastar a coluna inteira em vez de clicar na letra.</li></ul></div>' +
    '<div class="card"><h3>⌨️ Atalho</h3>A Caixa de Nome é o seu atalho: clique, digite o endereço e <kbd>Enter</kbd>.</div>' +
    '<div class="card"><h3>🔗 Ponte para o Excel de verdade</h3>No Excel online (<b>excel.new</b>), digite <b>XFD1048576</b> na Caixa de Nome e aperte Enter: você chega à última célula da planilha. Depois digite <b>A1</b> para voltar.</div>' +
    '<div class="card"><h3>🟩 No Google Sheets é assim</h3>A Caixa de Nome também existe, à esquerda do fx, e funciona igual. A diferença: o Sheets começa com menos linhas (1.000) e cria mais quando você precisa.</div>' +
    '</div><div class="card" style="margin-top:14px"><div class="passo-n">Próxima cápsula</div><div class="big" style="margin-top:4px">1.2 · Selecionar</div><p class="hint" style="margin:4px 0 0">Clique, arrastar, Shift, Ctrl e seleções que pulam células: o primeiro passo de quase tudo no Excel.</p></div>';
  concluiFase(3);
}
iniciarCapsula([faseAprenda11, fasePratique11, faseSozinho11, faseResumo11]);
