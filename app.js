const express = require('express');
const app = express();

const pedidosRoutes = require('./routes/pedidos.routes');

app.use(express.json());
app.use(pedidosRoutes);

const PORTA = 3001;

app.listen(PORTA, () => {
  console.log(`pedidos rodando na porta ${PORTA}`);
});

module.exports = app;