// =====================================================================
//  Cápsula 1.4 · Tipos de dado
// =====================================================================
const OPC_14 = { arquivo: ARQ_CADASTRO, editaveis: "todas" };
const SERIAL_EX = serialDeData(15, 3, 2024);

const PASSOS_14 = [
  { t: "Cada vez que você confirma uma célula, o Excel decide: isso é <b>texto</b>, <b>número</b> ou <b>data</b>? A pista está no <span class='dest'>alinhamento</span>: no formato padrão, <b>texto vai para a esquerda</b>; <b>números e datas vão para a direita</b>.",
    anim: async (j) => { j.balao("A3", "Texto: à esquerda"); await j.w(1900); j.balao("E3", "Número: à direita"); await j.w(1900); j.balao("D3", "Data: à direita também"); await j.w(1900); j.balao("B3", "Telefone com parênteses e hífen: texto"); await j.w(2200); } },
  { t: "<b>Número</b> é aquilo com que dá para fazer conta. Digite <b>1500</b>: vai para a direita. Digite <b>1500 reais</b>: virou texto, foi para a esquerda e a barra de status não soma mais. Para o Excel, \"1500 reais\" é só uma frase.",
    anim: async (j) => { await j.clicar("G2"); await j.digitarTexto("G2", "1500"); await j.clicar("G3"); await j.digitarTexto("G3", "1500 reais"); j.balao("G3", "Texto: não entra em conta"); await j.w(1800); j.balao(null); await j.arrastar("G2", "G3"); j.spot("calc"); j.balao("calc", "Soma: 1500. O \"1500 reais\" ficou de fora"); await j.w(2600); },
    fim: (j) => { j.gravarTexto("G2", "1500"); j.gravarTexto("G3", "1500 reais"); } },
  { t: "No Brasil, a <b>vírgula</b> separa os centavos (<b>2,5</b>) e o <b>ponto</b> separa o milhar (<b>1.500</b> é mil e quinhentos). Os dois viram número normalmente.",
    anim: async (j) => { await j.clicar("G4"); await j.digitarTexto("G4", "2,5"); await j.clicar("G5"); await j.digitarTexto("G5", "1.500"); j.balao("G5", "Ambos à direita: números"); await j.w(2200); } },
  { t: "Agora o susto clássico: o CEP <b>01310100</b> vira <b>1310100</b>. O zero da frente some porque, para o Excel, aquilo é um <b>número</b>, e zero à esquerda não muda o valor de um número.",
    anim: async (j) => { await j.clicar("C14"); await j.digitarTexto("C14", "01310100", 150); j.balao("C14", "O zero sumiu e foi para a direita"); await j.w(2600); } },
  { t: "CEP, telefone, CPF e matrícula são <b>códigos</b>, não quantidades: guarde como <b>texto</b>. Jeito 1: com o hífen, como no cadastro (<b>01310-100</b>). Jeito 2: um <b>apóstrofo</b> antes (<b>'01310100</b>). O apóstrofo não aparece na célula, só na Barra de Fórmulas, e o Excel marca um <b>triângulo verde</b> no canto: \"número guardado como texto\".",
    anim: async (j) => { await j.clicar("C14"); await j.digitarTexto("C14", "'01310100", 150); j.balao("C14", "Zero mantido, à esquerda: texto"); await j.w(2000); j.balao(null); j.spot("fb"); j.balao("fb", "O apóstrofo só aparece aqui"); await j.w(2400); } },
  { t: "<b>Datas</b>: digite <b>15/03/2024</b> e ela vai para a direita. É que, por dentro, o Excel guarda a data como um número: a contagem de dias desde 1900 (essa é o dia <b>" + SERIAL_EX.toLocaleString("pt-BR") + "</b>). É por isso que dá para fazer conta com datas, como veremos mais adiante no curso.",
    anim: async (j) => { await j.clicar("D14"); await j.digitarTexto("D14", "15/03/2024"); j.balao("D14", "À direita: o Excel entendeu como data"); await j.w(2400); } },
  { t: "E se a data não existe? <b>31/02/2024</b> (fevereiro não tem dia 31) fica à <b>esquerda</b>: é só texto. Regra prática: <b>data parada à esquerda é sinal de que o Excel não entendeu</b>. Confira o dia, o mês e as barras.",
    anim: async (j) => { await j.clicar("D15"); await j.digitarTexto("D15", "31/02/2024"); j.balao("D15", "À esquerda: texto, não data"); await j.w(2400); } },
  { t: "Resumindo: <b>esquerda = texto</b>, <b>direita = número ou data</b>. Código que não entra em conta (CEP, telefone, CPF) vai como texto: com hífen ou com apóstrofo. E se algo foi para o lado errado, o Excel não entendeu o que você quis dizer.",
    anim: async (j) => { j.spot('th[data-c="A"]', 2); await j.w(1300); j.spot('th[data-c="E"]', 2); await j.w(1300); j.spot(null); } },
];

const naSP14 = (j) => j.ativa === "São Paulo";
const TAREFAS_14 = [
  { txt: "Na <b>C14</b>, digite o CEP <b>01001000</b> assim mesmo, só números, e aperte Enter. Observe o que acontece.", alvo: "C14",
    teste: (ev, j) => ev.tipo === "edit" && naSP14(j) && ev.a === "C14" && ev.texto.replace(/^'/, "") === "01001000",
    erro: (ev) => (ev.tipo === "edit" ? "Digite <b>01001000</b> na <b>C14</b>." : null),
    ok: (j) => (typeof j.valor("C14") === "number" ? "Viu? Virou <b>1001000</b>, à direita: o zero sumiu porque o Excel achou que era um número." : "Você já usou o apóstrofo! Na próxima tarefa a gente vê por quê."),
    dicas: ["A C14 é a célula do CEP na linha 14, embaixo do último CEP.", "Clique na C14, digite 01001000 e Enter."] },
  { txt: "Conserte: digite o CEP de novo na <b>C14</b>, agora com um <b>apóstrofo</b> antes: <b>'01001000</b>.", alvo: "C14",
    teste: (ev, j) => ev.tipo === "edit" && naSP14(j) && ev.a === "C14" && j.valor("C14") === "01001000",
    erro: (ev, j) => {
      if (ev.tipo !== "edit" || ev.a !== "C14") return null;
      if (typeof j.valor("C14") === "number") return "Ainda é número (o zero sumiu de novo). O apóstrofo vem <b>antes</b>: <b>'01001000</b>. Ele fica na tecla ao lado do 1 (ou perto do Enter, depende do teclado).";
      return "A C14 ficou <b>" + j.mostrar("C14") + "</b>. Digite <b>'01001000</b>.";
    },
    ok: () => "Agora sim: <b>01001000</b> à esquerda, com o triângulo verde. Clique nela e veja o apóstrofo na Barra de Fórmulas.",
    dicas: ["Comece com o apóstrofo ( ' ) e depois os números, sem espaço.", "Se o teclado colocar o apóstrofo só depois da próxima tecla, aperte espaço depois dele e apague o espaço. Ou digite com o hífen: 01001-000."] },
  { txt: "Na <b>D14</b>, digite a data de admissão <b>02/01/2025</b>.", alvo: "D14",
    teste: (ev, j) => ev.tipo === "edit" && naSP14(j) && ev.a === "D14" && j.valor("D14") === serialDeData(2, 1, 2025),
    erro: (ev, j) => {
      if (ev.tipo !== "edit" || ev.a !== "D14") return null;
      if (typeof j.valor("D14") === "string") return "Ficou à esquerda: o Excel não entendeu como data. Use dia/mês/ano com barras: <b>02/01/2025</b>.";
      return "Virou outra data (" + j.mostrar("D14") + "). Digite <b>02/01/2025</b>.";
    },
    ok: () => "À direita: o Excel reconheceu a data (2 de janeiro de 2025).",
    dicas: ["Dia, barra, mês, barra, ano: 02/01/2025.", "A D14 está destacada."] },
  { txt: "Na <b>D15</b>, digite <b>30/02/2025</b> e veja de que lado ela fica.", alvo: "D15",
    teste: (ev, j) => ev.tipo === "edit" && naSP14(j) && ev.a === "D15" && ev.texto === "30/02/2025",
    erro: (ev) => (ev.tipo === "edit" && ev.a === "D15" ? "Digite exatamente <b>30/02/2025</b>." : null),
    ok: () => "Ficou à <b>esquerda</b>: fevereiro não tem dia 30, então o Excel guardou como texto. É esse sinal que você vai procurar quando uma data \"não funcionar\".",
    dicas: ["Clique na D15 e digite 30/02/2025.", "A D15 está destacada."] },
  { txt: "Na <b>E14</b>, digite as vendas da Sofia com ponto de milhar: <b>38.500</b>.", alvo: "E14",
    teste: (ev, j) => ev.tipo === "edit" && naSP14(j) && ev.a === "E14" && j.valor("E14") === 38500,
    erro: (ev, j) => {
      if (ev.tipo !== "edit" || ev.a !== "E14") return null;
      if (typeof j.valor("E14") === "string") return "Ficou texto (à esquerda). Digite só o número: <b>38.500</b>, sem \"reais\" nem outras palavras.";
      return "Ficou " + j.mostrar("E14") + ". O pedido é <b>38.500</b> (trinta e oito mil e quinhentos).";
    },
    ok: () => "38.500 à direita: número. O ponto foi entendido como separador de milhar.",
    dicas: ["Digite 38.500 (com o ponto) e Enter.", "A E14 está destacada."] },
  { txt: "Selecione as vendas de <b>E2 até E14</b> e confira na barra de status que a Sofia entrou na soma.", alvo: "E14",
    teste: (ev, j) => ev.tipo === "sel" && naSP14(j) && ev.rot === "E2:E14" && typeof j.valor("E14") === "number",
    erro: (ev) => (ev.tipo === "sel" && /^E\d+:E\d+$/.test(ev.rot) && ev.rot !== "E2:E14" ? "Você selecionou <b>" + ev.rot + "</b>. Vá da E2 até a E14." : null),
    ok: (j) => "Soma: <b>" + (somaVendasSP() + 38500).toLocaleString("pt-BR") + "</b>, com a Sofia incluída. Se a venda dela fosse texto, ela ficaria de fora sem aviso.",
    dicas: ["Clique na E2 e dê Shift + clique na E14.", "Depois olhe a Soma lá embaixo, na barra de status."] },
];
const somaVendasSP = () => VEND_SP.reduce((t, v) => t + v[4], 0);

const ARQ_14S = comAjustes(ARQ_CADASTRO, { Osasco: { C5: 6036048, D6: "31/06/2023", E9: "45300 reais" } });
function faseAprenda14() {
  montaAprenda({ titulo: "Tipos de dado", lead: "Texto, número ou data: como o Excel decide, como saber o que ele entendeu e como guardar CEP e telefone sem perder o zero.", passos: PASSOS_14, opcoesJanela: OPC_14 });
}
function fasePratique14() {
  main.innerHTML = '<h1>Pratique junto</h1><p class="lead">Cadastre os dados da Sofia (linha 14) e observe o lado para onde cada coisa vai.</p><div id="t1"></div><div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ir para o desafio ▶</button></div>';
  tarefasGuiadas({ host: $("#t1"), tarefas: TAREFAS_14, opcoesJanela: OPC_14,
    aoTerminar: () => { concluiFase(1); return '<div class="fbk ok"><b>Agora você lê o que o Excel entendeu! 🎉</b>Esquerda é texto, direita é número ou data, e código vai como texto. Agora sem ajuda.</div>'; } });
  $("#seg").onclick = () => abrirFase(2);
}
function faseSozinho14() {
  main.innerHTML = '<h1>Agora sozinho</h1><p class="lead">Alguém digitou dados com problema na aba <b>Osasco</b>. Encontre cada um e responda com o <b>endereço</b> da célula.</p>' +
    '<div class="card"><div class="passo-n">Desafio</div><div class="qs"><div class="q" id="d1"></div><div class="q" id="d2"></div><div class="q" id="d3"></div></div></div>' +
    '<div id="jw" style="margin-top:14px"></div>' +
    '<div class="card" style="margin-top:16px"><div class="passo-n">Perguntas rápidas</div><div class="qs"><div class="q" id="c1"></div><div class="q" id="c2"></div><div class="q" id="c3"></div></div></div>' +
    '<div class="row" style="margin-top:16px"><button class="btn pri" id="seg">Ver o resumo ▶</button></div>';
  new Janela($("#jw"), { interativo: true, arquivo: ARQ_14S, editaveis: "todas" });
  const end = (s) => s.toUpperCase().replace(/[\s$]/g, "").replace(/^OSASCO!/, "");
  const pergunta = (id, enun, certa, okMsg, dicaCol) => resposta($("#" + id), { enun, ph: "ex.: B3",
    checar: (s) => { const t = end(s);
      if (t === certa) return { ok: true, msg: okMsg };
      if (/^\d+[A-Z]$/.test(t)) return { ok: false, msg: "Lembre: primeiro a letra, depois o número." };
      return { ok: false, msg: dicaCol }; } });
  pergunta("d1", "<b>1.</b> Um <b>CEP</b> perdeu o zero da frente. Em que célula?", "C5", "C5, o CEP da Simone Barros: 6036048, à direita. Para consertar: <b>06036-048</b> ou <b>'06036048</b>.", "Procure na coluna C (CEP) um valor alinhado à <b>direita</b> e com um dígito a menos.");
  pergunta("d2", "<b>2.</b> Uma <b>data</b> não foi entendida como data. Em que célula?", "D6", "D6: 31/06/2023 não existe (junho tem 30 dias), então ficou à esquerda, como texto.", "Procure na coluna D (Admissão) uma data alinhada à <b>esquerda</b>.");
  pergunta("d3", "<b>3.</b> A soma das vendas está menor do que deveria: uma venda não está sendo somada. Em que célula?", "E9", "E9: \"45300 reais\" é texto. Bastava digitar 45300.", "Procure na coluna E (Vendas) um valor à <b>esquerda</b>. Dica: selecione E2:E9 e compare a Contagem com a quantidade de números que a Soma considera.");
  escolha($("#c1"), { enun: "Você digita <b>007</b> numa célula e aperta Enter. O que aparece?", ops: ["007, à esquerda", "7, à direita", "007, à direita", "Uma mensagem de erro"], certo: 1,
    okMsg: "Vira o número 7: zero à esquerda não muda o valor de um número.", ruimMsg: "Pense no que aconteceu com o CEP 01310100." });
  escolha($("#c2"), { enun: "Qual destes o Excel entende como <b>número</b>?", ops: ["1500 reais", "12 kg", "1.250,75", "mil e duzentos"], certo: 2,
    okMsg: "Ponto de milhar e vírgula de centavos: 1.250,75 é número.", ruimMsg: "Palavras e unidades junto com o número transformam tudo em texto." });
  escolha($("#c3"), { enun: "Como guardar um <b>CPF</b> numa planilha?", ops: ["Como número, para ocupar menos espaço", "Como texto (com pontos e hífen, ou com apóstrofo)", "Como data", "Tanto faz"], certo: 1,
    okMsg: "CPF é código: não se faz conta com ele, e como número ele perderia zeros da frente.", ruimMsg: "Você soma CPFs? Se não faz conta, é texto." });
  $("#seg").onclick = () => { concluiFase(2); abrirFase(3); };
}
function faseResumo14() {
  main.innerHTML = '<h1>Resumo da cápsula</h1><p class="lead">Como saber o que o Excel entendeu do que você digitou.</p><div class="resumo">' +
    '<div class="card"><h3>↔️ A pista do alinhamento</h3>No formato padrão: <b>texto à esquerda</b>, <b>número e data à direita</b>.</div>' +
    '<div class="card"><h3>🔢 Número</h3>É o que entra em conta. Vírgula nos centavos (2,5), ponto no milhar (1.500). Palavras junto (\"1500 reais\") viram texto.</div>' +
    '<div class="card"><h3>🏷️ Código é texto</h3>CEP, telefone, CPF: guarde como texto, com hífen ou com <b>apóstrofo</b> antes (\'01310100).</div>' +
    '<div class="card"><h3>0️⃣ Zero sumido</h3>Se o zero da frente sumiu, o Excel guardou como número. Digite de novo como texto.</div>' +
    '<div class="card"><h3>📅 Data</h3>dia/mês/ano com barras (15/03/2024). Por dentro é um número de dias, por isso vai à direita.</div>' +
    '<div class="card"><h3>❓ Data à esquerda</h3>O Excel não entendeu: data impossível (31/02) ou digitada de outro jeito.</div>' +
    '<div class="card"><h3>⚠️ Erros comuns</h3><ul><li>CEP e telefone sem hífen perdendo o zero.</li><li>Valor com \"reais\" ou \"kg\" ficando fora da soma.</li><li>Data inválida que parece certa.</li></ul></div>' +
    '<div class="card"><h3>⌨️ Atalho</h3>O <b>apóstrofo</b> ( \' ) antes do valor: \"guarde exatamente como eu digitei\".</div>' +
    '<div class="card"><h3>🔗 Ponte para o Excel de verdade</h3>Clique no triângulo verde de uma célula: aparece um aviso amarelo com a opção de converter em número (se você quiser).</div>' +
    '<div class="card"><h3>🟩 No Google Sheets é assim</h3>Mesma lógica: texto à esquerda, números à direita e o apóstrofo para manter zeros.</div>' +
    '</div><div class="card" style="margin-top:14px"><div class="passo-n">Próxima cápsula</div><div class="big" style="margin-top:4px">1.5 · Atalhos de navegação</div><p class="hint" style="margin:4px 0 0">Atravesse uma lista de 40 vendedores em um segundo, sem rolar a tela.</p></div>';
  concluiFase(3);
}
iniciarCapsula([faseAprenda14, fasePratique14, faseSozinho14, faseResumo14]);
