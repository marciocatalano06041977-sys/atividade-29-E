const vendasDoDia = [
  { idVenda: 1, produto: "Cabo HDMI", valor: 35.00 },
  { idVenda: 2, produto: "SSD 480GB", valor: 240.00 },
  { idVenda: 3, produto: "Fonte 500W", valor: 310.00 },
  { idVenda: 4, produto: "Pendrive 64GB", valor: 45.00 }
];

// 1 e 2. Soma os valores usando .reduce() com acumulador inicial igual a 0
const faturamentoTotal = vendasDoDia.reduce((acumulador, venda) => {
  return acumulador + venda.valor;
}, 0);

// 3. Exibe o resultado formatado no console
console.log(`Faturamento total do dia: R$ ${faturamentoTotal}`);
