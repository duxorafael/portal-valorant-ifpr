import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      <section className="intro">
        <h1><strong>Bem-vindo ao Portal do Drex!</strong></h1>
        <h2>Pra que serve essa página?</h2>
        <p>
          Esta aplicação foi desenvolvida para o Projeto Final da disciplina de Desenvolvimento Web no IFPR,
          além de funcionar como meu espaço gamer oficial. Aqui você encontra um ecossistema completo:
          uma <b>Mini Wiki com todos os Agentes do Valorant</b>, um <b>Tracker em tempo real</b> para consultar o rank e métricas de qualquer jogador, um mural interativo no <b>Reclame Aqui</b> para desabafar sobre o balanceamento, nossos clipes, notícias do cenário competitivo e o histórico do meu squad.
        </p>
      </section>

      <section className="intro">
        <h2>Valorant</h2>
        <div className="val-logo">
          <img
            src="/assets/val_logo.png"
            alt="Logo Valorant"
            className="pc-apenas"
          />
        </div>
        <p>
          Lançado em 2020 pela{' '}
          <a href="https://pt.wikipedia.org/wiki/Riot_Games" target="_blank" rel="noreferrer">
            Riot Games
          </a>
          , Valorant é um jogo eletrônico de <b>tiro tático em primeira pessoa (FPS)</b>, <b>gratuito para jogar</b> (free-to-play), voltado para o nicho de jogos competitivos de alta precisão e estratégia. Na partida principal, duas equipes de cinco jogadores se enfrentam em rodadas de ataque e defesa, onde uma equipe tenta plantar a Spike e a outra tenta desarmar ou aniquilar o time adversário. Cada jogador controla um "Agente" com habilidades únicas que complementam o tiroteio tático e a movimentação estratégica.
        </p>
      </section>

      <section className="navegacao">
        <div className="intro">
          <h2>O que temos por aqui!</h2>
          <p>
            Explore todos os módulos da nossa aplicação full-stack:
          </p>
        </div>

        <div className="container-cards">
          <div className="card">
            <Link to="/agentes" className="card-link">
              <h3>Wiki Agentes</h3>
              <p>
                Consulte todos os agentes jogáveis, suas funções e as habilidades detalhadas em português direto da API oficial.
              </p>
            </Link>
          </div>

          <div className="card">
            <Link to="/tracker" className="card-link">
              <h3>Meu Rank & Tracker</h3>
              <p>
                Consulte estatísticas ao vivo (Rank, RR, K/D, HS%) de qualquer perfil competitivo com histórico salvo no banco.
              </p>
            </Link>
          </div>

          <div className="card">
            <Link to="/reclame-aqui" className="card-link">
              <h3>Reclame Aqui</h3>
              <p>
                Mural interativo da comunidade para registrar indignações com matchmaking, bugs, toxicidade e nerfs.
              </p>
            </Link>
          </div>

          <div className="card">
            <Link to="/companheiros" className="card-link">
              <h3>Os ruim de mira</h3>
              <p>
                Conheça os guerreiros que fecham lobby comigo no competitivo e entenda as regras de restrição de elo.
              </p>
            </Link>
          </div>

          <div className="card">
            <Link to="/clipes" className="card-link">
              <h3>Clipes & Destaques</h3>
              <p>
                As melhores e piores jogadas registradas no calor das partidas ranqueadas.
              </p>
            </Link>
          </div>

          <div className="card">
            <Link to="/noticias" className="card-link">
              <h3>News do VCT</h3>
              <p>
                Fique por dentro das transferências, resultados dos torneios internacionais e novidades da LOUD e do VCT.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
