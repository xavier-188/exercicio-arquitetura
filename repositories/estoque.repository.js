const estoque = {
  'teclado-mecanico': 42,
  'mouse-gamer': 15,
  'monitor-4k': 3
};

function consultar(sku) {
  return estoque[sku] ?? 0;
}

function baixar(sku, quantidade) {
  estoque[sku] -= quantidade;
}

module.exports = {
  consultar,
  baixar
};