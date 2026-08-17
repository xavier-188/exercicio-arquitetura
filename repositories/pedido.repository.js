const pedidos = [];
let proximoId = 1;

function criar(dados) {
  const pedido = {
    id: proximoId++,
    ...dados
  };

  pedidos.push(pedido);

  return pedido;
}

function buscarPorId(id) {
  return pedidos.find(p => p.id === id);
}

module.exports = {
  criar,
  buscarPorId
};