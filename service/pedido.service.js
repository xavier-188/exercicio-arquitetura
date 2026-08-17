const pedidosRepository = require('../repositories/pedidos.repository');
const estoqueRepository = require('../repositories/estoque.repository');

function criarPedido({clienteId, itens}){
    if (!clienteId || !Array.isArray(itens) || itens.length === 0) {
    const erro = new Error('clienteId e itens são obrigatórios.');
    erro.status = 400;
    throw erro;
  }

  for (const item of itens) {
    const disponivel = estoqueRepository.consultar(item.sku);

    if (disponivel < item.quantidade) {
      const erro = new Error(
        `Estoque insuficiente para ${item.sku}.`
      );
      erro.status = 409;
      throw erro;
    }
  }

  const total = itens.reduce(
    (soma, item) => soma + item.precoUnitario * item.quantidade,
    0
  );

  const pagamentoAprovado = total > 0;

  if (!pagamentoAprovado) {
    const erro = new Error('Pagamento recusado.');
    erro.status = 402;
    throw erro;
  }

  for (const item of itens) {
    estoqueRepository.baixar(item.sku, item.quantidade);
  }

  const pedido = pedidosRepository.criar({
    clienteId,
    itens,
    total,
    status: 'confirmado'
  });

  return pedido;
}

function buscarPedido(id) {
  return pedidosRepository.buscarPorId(id);
}

module.exports = {
  criarPedido,
  buscarPedido
}