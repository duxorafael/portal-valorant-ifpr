import React, { useState, useEffect } from 'react';

export default function ReclameAqui() {
  const [reclamacoes, setReclamacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [likedIds, setLikedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vava_liked_posts') || '[]');
    } catch {
      return [];
    }
  });

  // Estados do formulário
  const [autor, setAutor] = useState('');
  const [categoria, setCategoria] = useState('matchmaking');
  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');

  const carregarReclamacoes = async () => {
    try {
      const res = await fetch('/api/reclamacoes');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setReclamacoes(json.data);
      }
    } catch (err) {
      console.error('Erro ao carregar mural:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarReclamacoes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!autor.trim() || !titulo.trim() || !mensagem.trim()) {
      setFeedback({ type: 'error', text: 'Preencha todos os campos antes de publicar.' });
      return;
    }

    setEnviando(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/reclamacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ autor, categoria, titulo, mensagem }),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Erro ao publicar reclamação.');
      }

      setFeedback({ type: 'success', text: 'Reclamação gravada com sucesso no banco de dados!' });
      setTitulo('');
      setMensagem('');
      carregarReclamacoes();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setEnviando(false);
    }
  };

  const handleLike = async (id) => {
    if (likedIds.includes(id)) return;

    try {
      const res = await fetch(`/api/reclamacoes/${id}/like`, { method: 'POST' });
      const json = await res.json();
      if (json.success && json.data) {
        setReclamacoes((prev) =>
          prev.map((item) => (item.id === id ? { ...item, likes: json.data.likes } : item))
        );
        const updatedLikes = [...likedIds, id];
        setLikedIds(updatedLikes);
        localStorage.setItem('vava_liked_posts', JSON.stringify(updatedLikes));
      } else if (res.status === 429) {
        const updatedLikes = [...likedIds, id];
        setLikedIds(updatedLikes);
        localStorage.setItem('vava_liked_posts', JSON.stringify(updatedLikes));
      }
    } catch (err) {
      console.error('Erro ao curtir reclamação:', err);
    }
  };

  const categoriaLabels = {
    matchmaking: 'Matchmaking',
    toxicidade: 'Toxicidade',
    bugs: 'Bugs e Glitches',
    balanceamento: 'Balanceamento & Nerfs',
    outro: 'Outro',
  };

  return (
    <main>
      <section className="introducao-reclamacoes">
        <div className="titulo-introducao">
          <h1><strong>MURAL DA INDIGNAÇÃO - RECLAME AQUI</strong></h1>
        </div>
        <div className="paragrafo-introducao">
          <p>
            Este é o espaço oficial da comunidade para reclamar de tudo que faz a gente passar raiva no Valorant.
            Todas as mensagens aqui são salvas no banco de dados SQLite do nosso servidor e exibidas em tempo real.
          </p>
        </div>
      </section>

      {/* Formulário de Nova Reclamação */}
      <section className="reclamacao-form-card">
        <h3 style={{ margin: '0 0 15px', color: '#ff4655', justifyContent: 'flex-start' }}>
          Deixe sua indignação registrada
        </h3>

        {feedback && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '4px',
              marginBottom: '15px',
              backgroundColor: feedback.type === 'success' ? 'rgba(66, 245, 192, 0.15)' : 'rgba(255, 70, 85, 0.15)',
              color: feedback.type === 'success' ? '#42f5c0' : '#ff4655',
              border: `1px solid ${feedback.type === 'success' ? '#42f5c0' : '#ff4655'}`
            }}
          >
            {feedback.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="reclamacao-form-grid">
            <div className="reclamacao-form-group">
              <label>Seu Nome ou Nick:</label>
              <input
                type="text"
                placeholder="Ex: Drex, VandalLover, CypherMain..."
                value={autor}
                maxLength={40}
                onChange={(e) => setAutor(e.target.value)}
                required
              />
            </div>

            <div className="reclamacao-form-group">
              <label>Categoria:</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="matchmaking">Matchmaking Desbalanceado</option>
                <option value="toxicidade">Toxicidade de Companheiros</option>
                <option value="bugs">Bugs & Detecção de Tiro</option>
                <option value="balanceamento">Nerfs & Agentes Quebrados</option>
                <option value="outro">Outro Desabafo</option>
              </select>
            </div>
          </div>

          <div className="reclamacao-form-group" style={{ marginBottom: '15px' }}>
            <label>Título do Desabafo:</label>
            <input
              type="text"
              placeholder="Ex: Não aguento mais perder 28 de RR por causa de troll"
              value={titulo}
              maxLength={80}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          <div className="reclamacao-form-group" style={{ marginBottom: '15px' }}>
            <label>Mensagem completa:</label>
            <textarea
              placeholder="Explique o que aconteceu, qual o bomb site invadido ou o que a Riot precisa consertar..."
              value={mensagem}
              maxLength={500}
              onChange={(e) => setMensagem(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-vava" disabled={enviando}>
            {enviando ? 'Gravando no Banco...' : 'Publicar no Mural'}
          </button>
        </form>
      </section>

      {/* Mural das Reclamações Cadastradas */}
      <section className="lista-reclamacoes">
        <div className="titulo-lista">
          <h3>Mural de Reclamações Recentes</h3>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: '#f5c042', margin: '30px 0' }}>
            Carregando mural do banco de dados...
          </p>
        ) : (
          <div className="reclamacao-mural">
            {reclamacoes.map((item) => {
              const jaCurtiu = likedIds.includes(item.id);
              return (
                <div key={item.id} className="reclamacao-post">
                  <div className="reclamacao-post-header">
                    <span className="reclamacao-post-tag">
                      {categoriaLabels[item.categoria] || item.categoria}
                    </span>
                    <span className="reclamacao-post-autor">
                      Postado por <strong>{item.autor}</strong> em{' '}
                      {new Date(item.criado_em).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <h4 style={{ margin: '8px 0', color: '#ece8e1', fontSize: '1.1rem' }}>
                    {item.titulo}
                  </h4>
                  <p style={{ margin: '8px 0 14px' }}>{item.mensagem}</p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      className="btn-like"
                      onClick={() => handleLike(item.id)}
                      disabled={jaCurtiu}
                      style={jaCurtiu ? { borderColor: '#42f5c0', color: '#42f5c0', cursor: 'default' } : {}}
                      title={jaCurtiu ? 'Você já apoiou esta reclamação' : 'Apoiar esta reclamação'}
                    >
                      {jaCurtiu ? `✅ Apoiado (${item.likes})` : `✊ Tamo Junto (${item.likes})`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
