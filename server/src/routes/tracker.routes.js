const express = require('express');
const router = express.Router();
const db = require('../database');

const DEFAULT_API_KEY = 'HDEV-7c3e8b8a-8640-4202-9023-0bf19f53c70d';

// GET /api/tracker/historico - Retorna as últimas buscas salvas no banco (sem duplicatas)
router.get('/historico', (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT h.*
      FROM historico_buscas h
      INNER JOIN (
        SELECT LOWER(nick) AS l_nick, LOWER(tag) AS l_tag, MAX(id) AS max_id
        FROM historico_buscas
        GROUP BY LOWER(nick), LOWER(tag)
      ) ultimos ON h.id = ultimos.max_id
      ORDER BY h.data_consulta DESC, h.id DESC
      LIMIT 8
    `);
    const historico = stmt.all();
    res.json({ success: true, data: historico });
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    res.status(500).json({ success: false, error: 'Erro ao consultar histórico de buscas.' });
  }
});

// GET /api/tracker/:nick/:tag - Consulta dados do jogador, calcula estatísticas e salva no SQLite
router.get('/:nick/:tag', async (req, res) => {
  const { nick, tag } = req.params;

  if (!nick || !tag) {
    return res.status(400).json({ success: false, error: 'Nick e Tag são obrigatórios.' });
  }

  const mmrUrl = `https://api.henrikdev.xyz/valorant/v2/mmr/br/${encodeURIComponent(nick)}/${encodeURIComponent(tag)}`;
  const matchesUrl = `https://api.henrikdev.xyz/valorant/v4/matches/br/pc/${encodeURIComponent(nick)}/${encodeURIComponent(tag)}?mode=competitive&size=10`;

  const activeKey = process.env.HENRIK_API_KEY || DEFAULT_API_KEY;
  const headers = {
    'Authorization': activeKey,
    'User-Agent': 'DrexTracker/1.0 (IFPR Web Project)'
  };

  try {
    // 1. Consulta MMR
    const mmrResp = await fetch(mmrUrl, { headers });
    if (mmrResp.status === 401 || mmrResp.status === 403) {
      return res.status(403).json({ success: false, error: 'Chave da HenrikDev API recusada pela Riot/HenrikDev.' });
    }
    if (!mmrResp.ok) {
      return res.status(mmrResp.status).json({
        success: false,
        error: `Jogador ${nick}#${tag} não encontrado ou perfil não público na API da Riot.`
      });
    }

    const mmrData = await mmrResp.json();
    const playerData = mmrData.data?.current_data || mmrData.data || {};
    const rankNome = playerData.currenttierpatched || 'Sem Rank';
    const rr = playerData.ranking_in_tier ?? 0;
    const mmrChange = playerData.mmr_change_to_last_game ?? 0;
    const elo = playerData.elo ?? 0;

    // 2. Consulta Matches para K/D e HS%
    let stats = {
      kd: '0.00',
      hsPercent: '0%',
      matchesAnalyzed: 0
    };

    try {
      const matchesResp = await fetch(matchesUrl, { headers });
      if (matchesResp.ok) {
        const matchesData = await matchesResp.json();
        const matches = Array.isArray(matchesData.data) ? matchesData.data : [];

        let totalKills = 0;
        let totalDeaths = 0;
        let totalHeadshots = 0;
        let totalBodyshots = 0;
        let totalLegshots = 0;

        matches.forEach((match) => {
          // Na v4 da HenrikDev, match.players é uma lista direta de jogadores.
          // Na v3 anterior, era match.players.all_players. Suportamos ambos:
          const players = Array.isArray(match.players)
            ? match.players
            : (match.players?.all_players || []);

          const target = players.find(
            (p) => p.name?.toLowerCase() === nick.toLowerCase() && p.tag?.toLowerCase() === tag.toLowerCase()
          );

          if (target && target.stats) {
            totalKills += target.stats.kills || 0;
            totalDeaths += target.stats.deaths || 0;
            totalHeadshots += target.stats.headshots || 0;
            totalBodyshots += target.stats.bodyshots || 0;
            totalLegshots += target.stats.legshots || 0;
          }
        });

        const totalShots = totalHeadshots + totalBodyshots + totalLegshots;
        const kd = totalDeaths > 0 ? (totalKills / totalDeaths).toFixed(2) : totalKills.toFixed(2);
        const hs = totalShots > 0 ? ((totalHeadshots / totalShots) * 100).toFixed(1) : '0';

        stats = {
          kd,
          hsPercent: `${hs}%`,
          matchesAnalyzed: matches.length
        };
      }
    } catch (matchesErr) {
      console.warn('Não foi possível calcular estatísticas das partidas:', matchesErr.message);
    }

    // 3. Salva no banco de dados SQLite (Remove consulta anterior do mesmo jogador para não repetir)
    try {
      db.prepare(`
        DELETE FROM historico_buscas 
        WHERE LOWER(nick) = LOWER(?) AND LOWER(tag) = LOWER(?)
      `).run(nick, tag);

      const insert = db.prepare(`
        INSERT INTO historico_buscas (nick, tag, rank_nome, rr, elo)
        VALUES (?, ?, ?, ?, ?)
      `);
      insert.run(nick, tag, rankNome, rr, elo);
    } catch (dbErr) {
      console.error('Erro ao salvar no banco SQLite:', dbErr);
    }

    return res.json({
      success: true,
      data: {
        player: `${nick}#${tag}`,
        nick,
        tag,
        rank: rankNome,
        rr,
        mmrChange,
        elo,
        stats
      }
    });
  } catch (error) {
    console.error('Erro no endpoint de tracker:', error);
    res.status(500).json({ success: false, error: 'Erro interno ao consultar perfil do jogador.' });
  }
});

module.exports = router;
