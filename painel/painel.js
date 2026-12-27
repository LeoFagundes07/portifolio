const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const inteiro = new Intl.NumberFormat("pt-BR");
const el = (id) => document.getElementById(id);
const AZUL = "#1f4fd8";

const diasDeAtraso = (p) =>
  p.status === "Entregue" ? 0 : Math.max(0, Math.round((new Date(POSICAO) - new Date(p.entrega)) / 86400000));
const somar = (lista) => lista.reduce((total, p) => total + p.valor, 0);
const dataBr = (iso) => iso.split("-").reverse().join("/");

function agrupar(lista, chave) {
  const grupos = {};
  for (const p of lista) grupos[chave(p)] = (grupos[chave(p)] || 0) + p.valor;
  return Object.entries(grupos);
}

function criarGrafico(id, horizontal) {
  const eixoValor = { beginAtZero: true, grid: { color: "#e4eaee" }, border: { display: false }, ticks: { maxTicksLimit: 5, callback: (v) => inteiro.format(v) } };
  const eixoNome = { grid: { display: false } };
  return new Chart(el(id), {
    type: "bar",
    data: { labels: [], datasets: [{ data: [], backgroundColor: AZUL, borderRadius: 4, maxBarThickness: 24 }] },
    options: {
      indexAxis: horizontal ? "y" : "x",
      maintainAspectRatio: false,
      animation: false,
      plugins: { legend: { display: false }, tooltip: { displayColors: false, callbacks: { label: (c) => moeda.format(c.raw) } } },
      scales: horizontal ? { x: eixoValor, y: eixoNome } : { x: eixoNome, y: eixoValor },
    },
  });
}

const porCliente = criarGrafico("g-cliente", true);
const porMes = criarGrafico("g-mes", false);

function preencher(grafico, pares) {
  grafico.data.labels = pares.map(([nome]) => nome);
  grafico.data.datasets[0].data = pares.map(([, valor]) => valor);
  grafico.update();
}

function linhaDaTabela(p) {
  const linha = document.createElement("tr");
  const atraso = diasDeAtraso(p);
  const celulas = [p.pedido, p.cliente, p.descricao, p.status, dataBr(p.entrega), atraso ? `${atraso} dias` : "", moeda.format(p.valor)];
  celulas.forEach((texto, i) => {
    const celula = linha.insertCell();
    celula.textContent = texto;
    if (i > 4) celula.className = "num";
    if (i === 5 && atraso) celula.classList.add("tarde");
  });
  return linha;
}

function atualizar() {
  const lista = PEDIDOS.filter((p) =>
    (!el("cliente").value || p.cliente === el("cliente").value) &&
    (!el("status").value || p.status === el("status").value) &&
    (!el("atrasados").checked || diasDeAtraso(p) > 0));
  const entregues = lista.filter((p) => p.status === "Entregue");
  const abertos = lista.filter((p) => p.status !== "Entregue");

  el("faturado").textContent = moeda.format(somar(entregues));
  el("aberto").textContent = moeda.format(somar(abertos));
  el("qtd").textContent = abertos.length;
  el("atraso").textContent = abertos.filter((p) => diasDeAtraso(p) > 0).length;

  preencher(porCliente, agrupar(entregues, (p) => p.cliente).sort((a, b) => b[1] - a[1]));
  preencher(porMes, agrupar(entregues, (p) => p.entrega.slice(0, 7)).sort()
    .map(([mes, valor]) => [mes.split("-").reverse().join("/"), valor]));

  const ordenados = [...lista].sort((a, b) => diasDeAtraso(b) - diasDeAtraso(a) || b.entrega.localeCompare(a.entrega));
  el("linhas").replaceChildren(...ordenados.map(linhaDaTabela));
  el("vazio").hidden = lista.length > 0;
}

for (const nome of [...new Set(PEDIDOS.map((p) => p.cliente))].sort()) el("cliente").add(new Option(nome));
for (const id of ["cliente", "status", "atrasados"]) el(id).addEventListener("change", atualizar);
atualizar();
