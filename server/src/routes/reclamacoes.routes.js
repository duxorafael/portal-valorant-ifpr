const express = require('express');
const router = express.Router();
const db = require('../database');

// Estruturas em memória para proteção Anti-Flood / Rate Limiting por IP
const postCooldowns = new Map(); // ip -> timestamp do último post
const likeRecords = new Set();   // "ip:postId" -> evita flood de likes no mesmo post
const POST_COOLDOWN_MS = 60 * 1000; // 60 segundos entre posts do mesmo IP

// GET /api/reclamacoes - Lista todas as reclamações
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM reclamacoes ORDER BY criado_em DESC, id DESC');
    const reclamacoes = stmt.all();
    res.json({ success: true, data: reclamacoes });
  } catch (error) {
    console.error('Erro ao buscar reclamações:', error);
    res.status(500).json({ success: false, error: 'Erro ao consultar banco de dados.' });
  }
});

// POST /api/reclamacoes - Cadastra uma nova reclamação (com proteção Anti-Flood)
router.post('/', (req, res) => {
  try {
    const clientIp = req.ip || req.connection?.remoteAddress || 'unknown';
    const now = Date.now();
    const lastPostTime = postCooldowns.get(clientIp) || 0;

    if (now - lastPostTime < POST_COOLDOWN_MS) {
      const waitSec = Math.ceil((POST_COOLDOWN_MS - (now - lastPostTime)) / 1000);
      return res.status(429).json({
        success: false,
        error: `Proteção Anti-Flood: aguarde ${waitSec}s antes de enviar outra reclamação.`
      });
    }

    const { autor, categoria, titulo, mensagem } = req.body;

    if (!autor || !categoria || !titulo || !mensagem) {
      return res.status(400).json({
        success: false,
        error: 'Todos os campos (autor, categoria, titulo e mensagem) são obrigatórios.'
      });
    }

    const cleanAutor = String(autor).trim();
    const cleanCategoria = String(categoria).trim();
    const cleanTitulo = String(titulo).trim();
    const cleanMensagem = String(mensagem).trim();

    if (cleanAutor.length > 40 || cleanTitulo.length > 80 || cleanMensagem.length > 500) {
      return res.status(400).json({
        success: false,
        error: 'Texto excede o limite máximo permitido (Autor: 40, Título: 80, Mensagem: 500 caracteres).'
      });
    }

    const stmt = db.prepare(`
      INSERT INTO reclamacoes (autor, categoria, titulo, mensagem, likes)
      VALUES (?, ?, ?, ?, 0)
    `);

    const result = stmt.run(cleanAutor, cleanCategoria, cleanTitulo, cleanMensagem);
    postCooldowns.set(clientIp, now);

    const novaReclamacao = db.prepare('SELECT * FROM reclamacoes WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ success: true, data: novaReclamacao });
  } catch (error) {
    console.error('Erro ao salvar reclamação:', error);
    res.status(500).json({ success: false, error: 'Erro ao persistir no banco de dados.' });
  }
});

// POST /api/reclamacoes/:id/like - Apoiar uma reclamação (limitado a 1 apoio por IP/post)
router.post('/:id/like', (req, res) => {
  try {
    const { id } = req.params;
    const clientIp = req.ip || req.connection?.remoteAddress || 'unknown';
    const likeKey = `${clientIp}:${id}`;

    if (likeRecords.has(likeKey)) {
      return res.status(429).json({
        success: false,
        error: 'Você já apoiou esta reclamação!'
      });
    }

    const stmt = db.prepare('UPDATE reclamacoes SET likes = likes + 1 WHERE id = ?');
    const result = stmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ success: false, error: 'Reclamação não encontrada.' });
    }

    likeRecords.add(likeKey);
    const atualizada = db.prepare('SELECT * FROM reclamacoes WHERE id = ?').get(id);
    res.json({ success: true, data: atualizada });
  } catch (error) {
    console.error('Erro ao dar like:', error);
    res.status(500).json({ success: false, error: 'Erro ao atualizar apoio.' });
  }
});

module.exports = router;
