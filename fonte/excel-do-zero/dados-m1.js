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
