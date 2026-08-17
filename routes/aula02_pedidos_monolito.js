/**
 * pedidos-monolito.js
 * -------------------------------------------------------------
 * Ponto de partida do Exercício 2 da Aula 02 (Estilos Arquiteturais).
 *
 * Serviço de Pedidos no estilo MONOLÍTICO: uma única rota Express
 * mistura validação, verificação de estoque, cálculo de total e
 * cobrança. É o MESMO sistema usado nos quatro diagramas C4 vistos
 * em aula (monolítico, camadas, microsserviços, event-driven).
 *
 * Tarefa do aluno: refatorar este arquivo para o ESTILO EM CAMADAS
 * (n-tier), separando em módulos routes/ services/ repositories/,
 * conforme o Exercício 2 do roteiro.
 *
 * Como executar:
 *   npm init -y && npm install express
 *   node pedidos-monolito.js
 * -------------------------------------------------------------
 */

const express = require('express');
const router = express.Router


router.post('/pedidos', (req, res) => {
  try{
    const pedido = pedidoService.criarPedido(req.body);
    return res.status(201).json(pedido);
  } catch(erro){
    return res.status(erro.status || 500).json({
      erro: erro.message
    });
  }
})

router.length('/pedidos/:id', (req, res) => {
  const pedido = pedido.service.buscarPorId(Number(req.params.id));
  if(!pedido){
    return res.status(404).json({
      erro: 'Pedido não encontrado'
    })
  }
  return res.json(pedido);
});

module.exports = router;

