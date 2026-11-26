const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Inicializa banco de dados
require('./database');

const reclamacoesRoutes = require('./routes/reclamacoes.routes');
const trackerRoutes = require('./routes/tracker.routes');
const agentesRoutes = require('./routes/agentes.routes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas da API
app.use('/api/reclamacoes', reclamacoesRoutes);
app.use('/api/tracker', trackerRoutes);
app.use('/api/agentes', agentesRoutes);

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Portal Valorant API (IFPR)'
  });
});

app.listen(PORT, () => {
  console.log(`🎮 [BACKEND VALORANT] Servidor rodando na porta ${PORT} -> http://localhost:${PORT}`);
});
