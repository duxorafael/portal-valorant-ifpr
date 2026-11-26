import React, { useState, useEffect, useRef } from 'react';

const rankList = [
  { name: 'Ferro', img: '/assets/ranks/Iron_2_Rank.webp', key: 'iron' },
  { name: 'Bronze', img: '/assets/ranks/Bronze_2_Rank.webp', key: 'bronze' },
  { name: 'Prata', img: '/assets/ranks/Silver_2_Rank.webp', key: 'silver' },
  { name: 'Ouro', img: '/assets/ranks/Gold_2_Rank.webp', key: 'gold' },
  { name: 'Platina', img: '/assets/ranks/Platinum_2_Rank.webp', key: 'platinum' },
  { name: 'Diamante', img: '/assets/ranks/Diamond_2_Rank.webp', key: 'diamond' },
  { name: 'Ascendente', img: '/assets/ranks/Ascendant_2_Rank.webp', key: 'ascendant' },
  { name: 'Imortal', img: '/assets/ranks/Immortal_2_Rank.webp', key: 'immortal' },
  { name: 'Radiante', img: '/assets/ranks/Radiant_Rank.webp', key: 'radiant' },
];

export default function Tracker() {
  const [nick, setNick] = useState('Drex');
  const [tag, setTag] = useState('Nay0o');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [playerData, setPlayerData] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [activeSkills, setActiveSkills] = useState({});
  const skillRefs = useRef({});

  // Busca histórico de pesquisas recentes salvas no SQLite
  const fetchHistorico = async () => {
    try {
      const res = await fetch('/api/tracker/historico');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setHistorico(json.data);
      }
    } catch (err) {
      console.error('Erro ao buscar histórico:', err);
    }
  };

  const buscarJogador = async (targetNick, targetTag) => {
    const n = (targetNick || nick).trim();
    const t = (targetTag || tag).trim();

    if (!n || !t) {
      setError('Por favor, informe tanto o Nick quanto a Tag.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/tracker/${encodeURIComponent(n)}/${encodeURIComponent(t)}`);
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Não foi possível carregar os dados deste jogador.');
      }

      setPlayerData(json.data);
      setNick(n);
      setTag(t);
      fetchHistorico();
    } catch (err) {
      setError(err.message);
      setPlayerData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistorico();
    buscarJogador('Drex', 'Nay0o');
  }, []);

  // Detector de Scroll Preciso: Só acende cada habilidade quando ela entra na linha de visão real da tela!
  useEffect(() => {
    const skillKeys = ['classe', 'cage', 'cam', 'trip', 'ult'];

    const checkSkillsOnScroll = () => {
      // Se ainda estiver no topo da página sem rolar, mantém tudo apagado
      if (window.scrollY < 120) {
        setActiveSkills({});
        return;
      }

      const windowH = window.innerHeight;
      const triggerBottom = windowH * 0.78; // Só acende quando já subiu 22% pra dentro da tela
      const triggerTop = windowH * 0.12;    // Apaga se subir demais pro topo

      setActiveSkills((prev) => {
        let changed = false;
        const nextState = { ...prev };

        skillKeys.forEach((key) => {
          const el = skillRefs.current[key];
          if (!el) return;

          const rect = el.getBoundingClientRect();
          const elCenter = rect.top + rect.height / 2;
          const shouldBeActive = elCenter < triggerBottom && elCenter > triggerTop;

          if (Boolean(nextState[key]) !== shouldBeActive) {
            nextState[key] = shouldBeActive;
            changed = true;
          }
        });

        return changed ? nextState : prev;
      });
    };

    window.addEventListener('scroll', checkSkillsOnScroll, { passive: true });
    window.addEventListener('resize', checkSkillsOnScroll);

    return () => {
      window.removeEventListener('scroll', checkSkillsOnScroll);
      window.removeEventListener('resize', checkSkillsOnScroll);
    };
  }, []);

  const toggleSkillClick = (skillName) => {
    setActiveSkills((prev) => ({
      ...prev,
      [skillName]: !prev[skillName],
    }));
  };

  // Verifica se o rank atual corresponde a um dos elos da régua
  const isCurrentRank = (rankKey) => {
    if (!playerData || !playerData.rank) return false;
    return playerData.rank.toLowerCase().includes(rankKey);
  };

  return (
    <main>
      <div className="intro">
        <h1><strong>SISTEMA COMPETITIVO & TRACKER AO VIVO</strong></h1>
        <p>
          O sistema competitivo do Valorant opera com base em duas métricas principais: a sua{' '}
          <b>Classificação de Rank visível</b> (RR/pontos) e o seu <b>MMR oculto</b> (Matchmaking Rating).
          Consulte o desempenho de qualquer perfil pesquisando pelo Riot ID abaixo:
        </p>
      </div>

      {/* Formulário de Busca Dinâmica */}
      <section className="tracker-search-box">
        <div className="tracker-input-group">
          <input
            type="text"
            placeholder="Nickname (ex: Drex)"
            value={nick}
            onChange={(e) => setNick(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && buscarJogador()}
          />
          <span className="hash">#</span>
          <input
            type="text"
            placeholder="Tag (ex: Nay0o)"
            value={tag}
            style={{ width: '110px' }}
            onChange={(e) => setTag(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && buscarJogador()}
          />
        </div>
        <button className="btn-vava" onClick={() => buscarJogador()} disabled={loading}>
          {loading ? 'Consultando...' : 'Buscar Jogador'}
        </button>
      </section>

      {/* Últimas pesquisas (apenas Nome#Tag, sem rank ao lado) */}
      {historico.length > 0 && (
        <div className="search-history-container">
          <small style={{ color: '#a1a1aa' }}>Últimas pesquisas:</small>
          <div className="search-history-chips">
            {historico.map((item) => (
              <button
                key={item.id}
                className="history-chip"
                onClick={() => buscarJogador(item.nick, item.tag)}
              >
                {item.nick}#{item.tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p style={{ textAlign: 'center', color: '#ff4655', margin: '20px 0', fontWeight: 'bold' }}>
          {error}
        </p>
      )}

      {/* Tabela de Classificação do Jogador */}
      {playerData && (
        <section className="intro" aria-labelledby="tracker-title">
          <h2 id="tracker-title">Estatísticas de {playerData.player}</h2>

          <div className="tracker-table-wrap">
            <table id="tracker-table">
              <caption>Classificação competitiva ao vivo</caption>
              <thead>
                <tr>
                  <th scope="col">Jogador</th>
                  <th scope="col">Rank Atual</th>
                  <th scope="col">RR</th>
                  <th scope="col">Variação da Última Partida</th>
                </tr>
              </thead>
              <tbody id="tracker-results">
                <tr>
                  <td>{playerData.player}</td>
                  <td><strong>{playerData.rank}</strong></td>
                  <td>{playerData.rr} RR</td>
                  <td style={{ color: playerData.mmrChange >= 0 ? '#42f5c0' : '#ff4655' }}>
                    {playerData.mmrChange > 0 ? `+${playerData.mmrChange}` : playerData.mmrChange} RR
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Régua de Elos com Marcador Dinâmico */}
      <h2>Onde o jogador está posicionado:</h2>
      <div className="box-ranks">
        {rankList.map((rank) => {
          const current = isCurrentRank(rank.key);
          return (
            <div
              key={rank.key}
              className={`ranks ${rank.name} ${current ? 'is-current' : ''}`}
            >
              {current && (
                <span className="rank-current-indicator" aria-label="Seu rank atual" />
              )}
              <img src={rank.img} alt={`Rank ${rank.name}`} />
            </div>
          );
        })}
      </div>

      {/* Estatísticas de Partidas */}
      {playerData?.stats && (
        <div className="intro" style={{ marginTop: '30px' }}>
          <h2><strong>Desempenho nas Últimas Partidas</strong></h2>
          <p>
            Métricas calculadas a partir das últimas partidas competitivas analisadas:
          </p>
          <table>
            <caption>Estatísticas Analíticas</caption>
            <thead>
              <tr>
                <th scope="col">Métrica</th>
                <th scope="col">Resultado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">K/D (Abates / Mortes)</th>
                <td>{playerData.stats.kd}</td>
              </tr>
              <tr>
                <th scope="row">HS% (Tiros na Cabeça)</th>
                <td>{playerData.stats.hsPercent}</td>
              </tr>
              <tr>
                <th scope="row">Partidas Analisadas</th>
                <td>{playerData.stats.matchesAnalyzed}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Showcase Interativo do Cypher (Acende na sua frente ao rolar o scroll!) */}
      <div style={{ marginTop: '40px' }}>
        <h1>Meu boneco favorito</h1>
        <div className="intro">
          <h2>Boneco???</h2>
          <p>
            No Valorant, os personagens são chamados de "Agentes" e divididos em 4 classes: Duelistas, Iniciadores, Controladores e Sentinelas. Entre os meus favoritos indiscutíveis está o Cypher, o mestre do controle e da informação.
          </p>
        </div>

        <div>
          <h2>O meu favorito</h2>
          <div className="cypherhub">
            <div className="cypher">
              <img src="/assets/cypherthings/cypher.png" alt="Cypher" />
            </div>
            <div className="vertical">
              <div
                ref={(el) => (skillRefs.current.classe = el)}
                className={`agtkit agt-classe ${activeSkills.classe ? 'active' : ''}`}
                onClick={() => toggleSkillClick('classe')}
              >
                <img src="/assets/gamethings/50px-SentinelClassSymbol.webp" alt="Sentinela" />
                <p>
                  (Sentinela): Especialista em coleta de informação e controle de mapa, focado em travar o avanço inimigo e vigiar as costas do time.
                </p>
              </div>

              <div
                ref={(el) => (skillRefs.current.cage = el)}
                className={`agtkit agt-cage ${activeSkills.cage ? 'active' : ''}`}
                onClick={() => toggleSkillClick('cage')}
              >
                <img src="/assets/cypherthings/50px-Cyber_Cage.png" alt="Jaula Cibernética" />
                <p>
                  JAULA CIBERNÉTICA (Q): Atira uma armadilha no chão que cria uma zona de visão bloqueada e emite um som quando inimigos passam por ela.
                </p>
              </div>

              <div
                ref={(el) => (skillRefs.current.cam = el)}
                className={`agtkit agt-cam ${activeSkills.cam ? 'active' : ''}`}
                onClick={() => toggleSkillClick('cam')}
              >
                <img src="/assets/cypherthings/50px-Spycam.webp" alt="Câmera de Vigilância" />
                <p>
                  CÂMERA DE VIGILÂNCIA (E): Posiciona uma câmera remota para monitorar áreas e disparar um dardo rastreador.
                </p>
              </div>

              <div
                ref={(el) => (skillRefs.current.trip = el)}
                className={`agtkit agt-trip ${activeSkills.trip ? 'active' : ''}`}
                onClick={() => toggleSkillClick('trip')}
              >
                <img src="/assets/cypherthings/50px-Trapwire.webp" alt="Fio-Armadilha" />
                <p>
                  FIO-ARMADILHA (C): Instala um fio invisível entre paredes que prende, revela e aplica tontura nos inimigos que o atravessarem.
                </p>
              </div>

              <div
                ref={(el) => (skillRefs.current.ult = el)}
                className={`agtkit agt-ult ${activeSkills.ult ? 'active' : ''}`}
                onClick={() => toggleSkillClick('ult')}
              >
                <img src="/assets/cypherthings/50px-Neural_Theft.png" alt="Assalto Neural" />
                <p>
                  ASSALTO NEURAL (X / Ultimate): Usa o corpo de um inimigo abatido para revelar instantaneamente a posição de todos os adversários vivos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
