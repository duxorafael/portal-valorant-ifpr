const express = require('express');
const router = express.Router();

let cachedAgents = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hora de cache

// GET /api/agentes - Lista todos os agentes em PT-BR
router.get('/', async (req, res) => {
  const now = Date.now();

  if (cachedAgents && (now - lastFetchTime < CACHE_TTL_MS)) {
    return res.json({ success: true, source: 'cache', data: cachedAgents });
  }

  try {
    const response = await fetch('https://valorant-api.com/v1/agents?language=pt-BR&isPlayableCharacter=true');
    if (!response.ok) {
      throw new Error(`Falha na API oficial: status ${response.status}`);
    }

    const json = await response.json();
    const agents = (json.data || []).map((agent) => ({
      uuid: agent.uuid,
      displayName: agent.displayName,
      description: agent.description,
      developerName: agent.developerName,
      role: agent.role ? {
        uuid: agent.role.uuid,
        displayName: agent.role.displayName,
        description: agent.role.description,
        displayIcon: agent.role.displayIcon
      } : null,
      displayIcon: agent.displayIcon,
      fullPortrait: agent.fullPortrait,
      bustPortrait: agent.bustPortrait,
      background: agent.background,
      backgroundGradientColors: agent.backgroundGradientColors,
      abilities: (agent.abilities || []).map((ab) => ({
        slot: ab.slot,
        displayName: ab.displayName,
        description: ab.description,
        displayIcon: ab.displayIcon
      }))
    }));

    cachedAgents = agents;
    lastFetchTime = now;

    res.json({ success: true, source: 'upstream', data: agents });
  } catch (error) {
    console.error('Erro ao buscar agentes:', error);
    // Se der erro mas tivermos cache antigo, retorna ele
    if (cachedAgents) {
      return res.json({ success: true, source: 'stale-cache', data: cachedAgents });
    }
    res.status(500).json({ success: false, error: 'Não foi possível carregar os agentes do Valorant.' });
  }
});

module.exports = router;
