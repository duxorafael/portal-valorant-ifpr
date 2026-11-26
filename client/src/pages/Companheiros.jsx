import React from 'react';

export default function Companheiros() {
  return (
    <main>
      <section className="intro">
        <h1><strong>Com quem eu jogo!</strong></h1>
        <h2><b>A formação do squad e as regras de restrição de elo</b></h2>
        <p>
          No Valorant, as partidas competitivas podem ser jogadas em diferentes formatos: em grupo fechado de 5 pessoas (o famoso five-stack), em trio, em dupla (duo) ou totalmente sozinho (soloqueue).
        </p>
        <p>
          Para manter as partidas justas, o sistema do jogo aplica travas rígidas de elo. Nas filas solo, duo e trio, jogadores de ranks muito distantes não conseguem buscar partida juntos — o que evita a criação de cenários desequilibrados onde um jogador de nível avançado domine uma sala de nível mais baixo.
        </p>
        <p>
          A exceção a essa regra ocorre nas formações em 5-stack. Nesse formato, o jogo libera a fila para amigos de qualquer rank jogarem juntos, independentemente da distância entre os elos. Para compensar essa disparidade e evitar abusos, o sistema aplica uma redução progressiva no ganho e na perda de pontos de Classificação (RR) ao final de cada partida, calculando o desconto com base no tamanho da diferença entre o maior e o menor Rank do grupo.
        </p>
      </section>

      <section className="amigos">
        <div className="intro">
          <h2><b>Por que jogar com amigos!</b></h2>
          <p>
            Jogar com amigos transforma completamente a experiência no jogo. Além de aumentar a diversão e aliviar a tensão das partidas competitivas, a comunicação alinhada permite testar novas estratégias, aprender juntos e evoluir o nível de jogo em equipe ao longo do tempo.
          </p>
        </div>

        <section className="companheiros">
          <h3>Meus amigos e companheiros de jogo!</h3>

          <div className="etl">
            <h4>Nay0o</h4>
            <p>
              A minha parceira de todas as horas e a pessoa com quem mais divido o campo de batalha. Além de ser uma jogadora extremamente habilidosa e técnica, ela é a minha namorada incrível que eu amo demais. Suas jogadas criativas e ideias imprevisíveis trazem o equilíbrio perfeito entre momentos geniais e boas risadas durante a partida. Ela sempre entrega o seu máximo para garantir a nossa vitória e, mesmo nos dias em que o resultado não vem, continuo com a certeza de que ainda vamos subir muito longe juntos. <b>(Peak Rank: Imortal 1)</b>
            </p>
          </div>

          <div className="etl">
            <h4>Tarison</h4>
            <p>
              Se eu falar que sou melhor que esse cara, eu provavelmente estarei mentindo, porque esse cara é muito bom! Formado em farmar aura, ele mogga os betinhas do próprio rank sem deixar nada pro beta. Esse é o maluco mais gente boa que eu conheço, não mata nem formiga, mas no jogo... é outro nível. Infelizmente o maldito desencantou dos 97 pontos e pegou o rank de verdade. <b>(Peak Rank: Imortal 2)</b>
            </p>
          </div>

          <div className="etl">
            <h4>Ratão</h4>
            <p>
              O grande responsável por me apresentar ao Valorant e também à minha namorada. A nossa amizade já dura mais de 10 anos, vindo desde uma época antiga, e ele é uma daquelas pessoas indispensáveis que vou levar para a vida toda. Embora a gente não consiga jogar juntos com tanta frequência hoje em dia, ele garante as melhores risadas do grupo e não poderia deixar de ter sua menção honrosa aqui. <b>(Peak Rank: Imortal 2)</b>
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
