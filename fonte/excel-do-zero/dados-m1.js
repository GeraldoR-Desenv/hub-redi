// =====================================================================
//  Dados do Módulo 1: "Cadastro de vendedores" ampliado
//  (nomes, telefones e CEPs são fictícios)
// =====================================================================
function montarAba(linhas) {
  const d = { A1: "Vendedor", B1: "Telefone", C1: "CEP", D1: "Admissão", E1: "Vendas (R$)" };
  linhas.forEach(([nome, tel, cep, adm, vendas], i) => {
    const r = i + 2;
    d["A" + r] = nome; d["B" + r] = tel; d["C" + r] = cep; d["D" + r] = adm; d["E" + r] = vendas;
  });
  return d;
}
const CAB_M1 = { A1: { neg: true, fill: true }, B1: { neg: true, fill: true }, C1: { neg: true, fill: true }, D1: { neg: true, fill: true }, E1: { neg: true, fill: true } };
const VEND_SP = [
  ["Ana Souza", "(11) 90000-0101", "01310-100", "15/03/2021", 52000],
  ["Marcos Rocha", "(11) 90000-0102", "04538-132", "02/08/2019", 47000],
  ["Júlia Prado", "(11) 90000-0103", "05402-000", "10/01/2023", 39000],
  ["Rafael Costa", "(11) 90000-0104", "03164-050", "21/06/2020", 44500],
  ["Beatriz Lima", "(11) 90000-0105", "02012-010", "05/11/2022", 51200],
  ["Thiago Nunes", "(11) 90000-0106", "04101-300", "30/04/2018", 36800],
  ["Camila Ribeiro", "(11) 90000-0107", "05024-000", "18/09/2021", 48900],
  ["Lucas Ferreira", "(11) 90000-0108", "01504-001", "07/02/2024", 29700],
  ["Patrícia Gomes", "(11) 90000-0109", "04013-002", "12/12/2017", 55300],
  ["Rodrigo Alves", "(11) 90000-0110", "03303-000", "25/07/2022", 41000],
  ["Larissa Mendes", "(11) 90000-0111", "05315-010", "03/03/2023", 37400],
  ["Eduardo Pires", "(11) 90000-0112", "02403-001", "14/10/2020", 46100],
];
const VEND_CARAP = [
  ["Bruno Lima", "(11) 90000-0201", "06310-030", "11/05/2021", 38000],
  ["Fernanda Reis", "(11) 90000-0202", "06320-290", "28/01/2020", 44000],
  ["Gustavo Moura", "(11) 90000-0203", "06322-110", "09/09/2022", 35200],
  ["Aline Castro", "(11) 90000-0204", "06341-000", "16/06/2019", 42700],
  ["Diego Santos", "(11) 90000-0205", "06326-180", "01/12/2023", 27900],
  ["Renata Lopes", "(11) 90000-0206", "06315-000", "20/03/2018", 49800],
];
const VEND_OSASCO = [
  ["Carla Dias", "(11) 90000-0301", "06010-000", "13/07/2019", 61000],
  ["Diego Alves", "(11) 90000-0302", "06023-010", "04/04/2021", 47000],
  ["Paulo Nunes", "(11) 90000-0303", "06090-020", "22/10/2022", 35000],
  ["Simone Barros", "(11) 90000-0304", "06036-048", "08/02/2020", 43600],
  ["Vitor Hugo", "(11) 90000-0305", "06110-000", "17/08/2023", 31200],
  ["Mariana Teles", "(11) 90000-0306", "06040-470", "29/05/2018", 52900],
  ["André Moreira", "(11) 90000-0307", "06053-000", "06/01/2024", 26500],
  ["Paula Freitas", "(11) 90000-0308", "06233-030", "19/11/2021", 45300],
];
const ARQ_CADASTRO = {
  nome: "Cadastro de vendedores", linhas: 30, larguras: { A: 128, B: 124, C: 84, D: 88, E: 96 },
  abas: [
    { nome: "São Paulo", fmt: CAB_M1, dados: montarAba(VEND_SP) },
    { nome: "Carapicuíba", fmt: CAB_M1, dados: montarAba(VEND_CARAP) },
    { nome: "Osasco", fmt: CAB_M1, dados: montarAba(VEND_OSASCO) },
  ],
};
// endereço da célula de um vendedor numa aba (ex.: celulaDe(VEND_SP, "Marcos Rocha", "C") → "C3")
const celulaDe = (lista, nome, col) => col + (lista.findIndex((v) => v[0] === nome) + 2);

// cópia de um arquivo com algumas células trocadas (para criar exercícios)
function comAjustes(arq, ajustes, extra = {}) {
  const c = JSON.parse(JSON.stringify(arq));
  Object.entries(ajustes).forEach(([aba, cel]) => { const a = c.abas.find((x) => x.nome === aba); Object.entries(cel).forEach(([k, v]) => { if (v === null) delete a.dados[k]; else a.dados[k] = v; }); });
  return Object.assign(c, extra);
}

// ---------- 1.5: todas as cidades numa lista só (40 vendedores) ----------
const VEND_BARUERI = [
  ["Igor Batista", "(11) 90000-0401", "06401-000", "03/02/2022", 39500],
  ["Natália Rocha", "(11) 90000-0402", "06454-000", "17/10/2019", 50100],
  ["Felipe Arruda", "(11) 90000-0403", "06460-030", "24/06/2021", 33800],
  ["Vanessa Cunha", "(11) 90000-0404", "06403-030", "09/01/2023", 41900],
  ["Leandro Dias", "(11) 90000-0405", "06420-120", "12/04/2018", 47600],
  ["Priscila Moraes", "(11) 90000-0406", "06410-000", "30/08/2020", 36300],
  ["Otávio Ramos", "(11) 90000-0407", "06455-010", "05/05/2024", 24800],
  ["Bianca Torres", "(11) 90000-0408", "06402-150", "21/11/2021", 45700],
  ["Henrique Lacerda", "(11) 90000-0409", "06414-007", "14/02/2019", 53400],
  ["Daniela Fontes", "(11) 90000-0410", "06440-170", "26/09/2022", 38100],
  ["Caio Mendonça", "(11) 90000-0411", "06465-200", "08/03/2020", 42200],
  ["Letícia Prado", "(11) 90000-0412", "06422-090", "19/07/2023", 30600],
  ["Marcelo Viana", "(11) 90000-0413", "06436-000", "02/12/2017", 57800],
  ["Tatiane Souza", "(11) 90000-0414", "06401-160", "11/06/2021", 40400],
];
const GERAL = [].concat(
  VEND_SP.map((v) => [v[0], "São Paulo", ...v.slice(1)]),
  VEND_CARAP.map((v) => [v[0], "Carapicuíba", ...v.slice(1)]),
  VEND_OSASCO.map((v) => [v[0], "Osasco", ...v.slice(1)]),
  VEND_BARUERI.map((v) => [v[0], "Barueri", ...v.slice(1)])
);
const SEM_TELEFONE = "Diego Santos"; // um buraco de propósito: Ctrl+↓ para antes dele
function montarGeral() {
  const d = { A1: "Vendedor", B1: "Cidade", C1: "Telefone", D1: "CEP", E1: "Admissão", F1: "Vendas (R$)" };
  GERAL.forEach((v, i) => { const r = i + 2; ["A", "B", "C", "D", "E", "F"].forEach((c, k) => { if (!(c === "C" && v[0] === SEM_TELEFONE)) d[c + r] = v[k]; }); });
  return d;
}
const CAB_GERAL = Object.fromEntries(["A1", "B1", "C1", "D1", "E1", "F1"].map((a) => [a, { neg: true, fill: true }]));
const ARQ_GERAL = {
  nome: "Vendedores - todas as cidades", linhas: 50, larguras: { A: 128, B: 96, C: 118, D: 80, E: 84, F: 92 },
  abas: [{ nome: "Todos", fmt: CAB_GERAL, dados: montarGeral() }],
};
const linhaDe = (nome) => GERAL.findIndex((v) => v[0] === nome) + 2;
