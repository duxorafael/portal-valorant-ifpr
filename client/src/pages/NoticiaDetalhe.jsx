import React, { useEffect } from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { noticiasData } from '../data/noticiasData';

export default function NoticiaDetalhe() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const noticia = noticiasData.find((n) => n.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!noticia) {
    return <Navigate to="/noticias" replace />;
  }

  const voltarComTransicao = (e) => {
    e.preventDefault();
    if (document.startViewTransition) {
      document.startViewTransition(() => {
        navigate('/noticias');
      });
    } else {
      navigate('/noticias');
    }
  };

  return (
    <main>
      <article className="noticia noticia-enter-forward">
        <p className="noticia-categoria">{noticia.categoria}</p>
        <h1>{noticia.titulo}</h1>
        <p className="noticia-data">{noticia.subtitulo}</p>

        <img
          className="noticia-capa"
          src={noticia.img}
          alt={noticia.titulo}
          style={{ viewTransitionName: 'noticia-capa-hero' }}
        />

        <div className="noticia-texto">
          {noticia.conteudo.map((paragrafo, idx) => (
            <p key={idx}>{paragrafo}</p>
          ))}

          {noticia.secaoTitulo && <h2>{noticia.secaoTitulo}</h2>}

          {noticia.secaoConteudo &&
            noticia.secaoConteudo.map((paragrafo, idx) => (
              <p key={idx}>{paragrafo}</p>
            ))}

          {noticia.tabelaPlacar && (
            <>
              <h2>Placar da Série:</h2>
              <table className="scoreboard-table">
                <thead>
                  <tr>
                    <th>Mapa</th>
                    <th>LOUD</th>
                    <th></th>
                    <th>100T</th>
                    <th>Detalhe</th>
                  </tr>
                </thead>
                <tbody>
                  {noticia.tabelaPlacar.map((round, idx) => (
                    <tr key={idx}>
                      <td>{round.mapa}</td>
                      <td className={round.loudWin ? 'win' : ''}>{round.loud}</td>
                      <td>x</td>
                      <td className={!round.loudWin ? 'win' : ''}>{round.op}</td>
                      <td>{round.detalhe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>

        <a
          className="voltar-noticias"
          href="/noticias"
          onClick={voltarComTransicao}
        >
          ← Voltar para as notícias
        </a>
      </article>
    </main>
  );
}
