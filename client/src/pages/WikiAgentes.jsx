import React, { useState, useEffect } from 'react';

export default function WikiAgentes() {
  const [agentes, setAgentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroRole, setFiltroRole] = useState('Todos');
  const [agenteSelecionado, setAgenteSelecionado] = useState(null);

  useEffect(() => {
    async function carregarAgentes() {
      try {
        setLoading(true);
        const res = await fetch('/api/agentes');
        const json = await res.json();

        if (json.success && Array.isArray(json.data)) {
          // Filtra agentes válidos que possuem ícone
          const validos = json.data.filter((ag) => ag.displayIcon && ag.displayName);
          setAgentes(validos);
        } else {
          throw new Error(json.error || 'Erro ao carregar dados dos agentes.');
        }
      } catch (err) {
        console.error(err);
        setError('Não foi possível conectar ao catálogo de agentes da Riot.');
      } finally {
        setLoading(false);
      }
    }

    carregarAgentes();
  }, []);

  const roles = ['Todos', 'Sentinela', 'Duelista', 'Controlador', 'Iniciador'];

  const agentesFiltrados = agentes.filter((ag) => {
    if (filtroRole === 'Todos') return true;
    return ag.role?.displayName?.toLowerCase() === filtroRole.toLowerCase();
  });

  return (
    <main>
      <section className="intro">
        <h1><strong>MINI WIKI DOS AGENTES</strong></h1>
        <p>
          Explore o catálogo oficial de todos os agentes jogáveis do Valorant.
          Consulte seus papéis táticos, habilidades de assinatura, supremas e descrições completas em português direto da API oficial da comunidade.
        </p>
      </section>

      {/* Filtros de Classe */}
      <div className="wiki-filters">
        {roles.map((role) => (
          <button
            key={role}
            className={`wiki-filter-btn ${filtroRole === role ? 'active' : ''}`}
            onClick={() => setFiltroRole(role)}
          >
            {role}
          </button>
        ))}
      </div>

      {loading && (
        <p style={{ textAlign: 'center', color: '#f5c042', margin: '40px 0' }}>
          Carregando catálogo de agentes...
        </p>
      )}

      {error && (
        <p style={{ textAlign: 'center', color: '#ff4655', margin: '40px 0' }}>
          {error}
        </p>
      )}

      {/* Grid de Agentes */}
      {!loading && !error && (
        <div className="agents-grid">
          {agentesFiltrados.map((agente) => (
            <div
              key={agente.uuid}
              className="agent-card"
              onClick={() => setAgenteSelecionado(agente)}
            >
              <div className="agent-card-img-wrap">
                <img
                  src={agente.bustPortrait || agente.displayIcon}
                  alt={agente.displayName}
                  loading="lazy"
                />
              </div>
              <div className="agent-card-info">
                <h3>{agente.displayName}</h3>
                {agente.role && (
                  <div className="agent-card-role">
                    {agente.role.displayIcon && (
                      <img src={agente.role.displayIcon} alt={agente.role.displayName} />
                    )}
                    <span>{agente.role.displayName}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Detalhado do Agente */}
      {agenteSelecionado && (
        <div className="modal-overlay" onClick={() => setAgenteSelecionado(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setAgenteSelecionado(null)}
              aria-label="Fechar"
            >
              &times;
            </button>

            <div className="modal-agent-header">
              <img
                src={agenteSelecionado.displayIcon}
                alt={agenteSelecionado.displayName}
                className="modal-agent-icon"
              />
              <div>
                <h2 style={{ margin: '0 0 5px', color: '#ff4655' }}>
                  {agenteSelecionado.displayName}
                </h2>
                {agenteSelecionado.role && (
                  <div className="agent-card-role">
                    {agenteSelecionado.role.displayIcon && (
                      <img src={agenteSelecionado.role.displayIcon} alt="" />
                    )}
                    <span>{agenteSelecionado.role.displayName}</span>
                  </div>
                )}
              </div>
            </div>

            <p style={{ marginBottom: '20px' }}>{agenteSelecionado.description}</p>

            <div className="modal-agent-abilities">
              <h3 style={{ justifyContent: 'flex-start', color: '#42f5c0', marginBottom: '10px' }}>
                Habilidades
              </h3>
              {agenteSelecionado.abilities.map((ab, idx) => (
                <div key={idx} className="modal-ability-item">
                  {ab.displayIcon && (
                    <img src={ab.displayIcon} alt={ab.displayName} className="modal-ability-icon" />
                  )}
                  <div>
                    <h4 style={{ margin: '0 0 4px', color: '#f5c042' }}>
                      {ab.slot ? `[${ab.slot}] ` : ''}{ab.displayName}
                    </h4>
                    <p style={{ fontSize: '0.85rem' }}>{ab.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
