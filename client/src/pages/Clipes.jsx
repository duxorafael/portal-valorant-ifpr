import React from 'react';

export default function Clipes() {
  const clipes = [
    {
      id: 1,
      titulo: 'Valorant Edit & Montage — Balas e Phonk',
      descricao: 'Aquelas jogadas inesperadas, one-taps de Vandal no compasso da música e partidas onde a mira estava em dia.',
      videoUrl: 'https://www.youtube-nocookie.com/embed/KDx5WrZ7mmI'
    },
    {
      id: 2,
      titulo: 'Moonlight 🌙 — Valorant Edit & Highlights',
      descricao: 'Sincronia pura entre cada bala e a batida, flicks rápidos e jogadas limpas nas filas competitivas.',
      videoUrl: 'https://www.youtube-nocookie.com/embed/prevxQTdkGo'
    },
    {
      id: 3,
      titulo: 'Radiant Montage & Highlights Competitivos',
      descricao: 'Clutches no limite do tempo, flicks absurdos e momentos que salvam o round.',
      videoUrl: 'https://www.youtube-nocookie.com/embed/wlNmShwGaJY'
    }
  ];

  return (
    <main>
      <section className="intro">
        <h1><strong>Meus Highlights & Clipes</strong></h1>
        <p>
          Aqui ficam os melhores momentos, jogadas insanas e referências de mira no Valorant:
          aquelas balas inesperadas, os tiros que deram certo por milagre e as partidas em que tudo encaixou.
        </p>
      </section>

      <section className="clipes-grid">
        {clipes.map((clipe) => (
          <div key={clipe.id} className="clipe-card">
            <div className="clipe-frame-wrap">
              <iframe
                src={clipe.videoUrl}
                title={clipe.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="clipe-info">
              <h3>{clipe.titulo}</h3>
              <p>{clipe.descricao}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
