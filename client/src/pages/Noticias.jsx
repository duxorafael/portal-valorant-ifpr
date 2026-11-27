import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { noticiasData } from '../data/noticiasData';

export default function Noticias() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoomingSlug, setZoomingSlug] = useState(null);
  const navigate = useNavigate();

  /*---------------------------------------------------CARROSSEL---------------------------------------------------*/
  const prevSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? noticiasData.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === noticiasData.length - 1 ? 0 : prev + 1));
  };

  const abrirNoticiaComZoom = (e, slug) => {
    e.preventDefault();
    if (zoomingSlug) return;

    setZoomingSlug(slug);

    setTimeout(() => {
      if (document.startViewTransition) {
        document.startViewTransition(() => {
          navigate(`/noticias/${slug}`);
        });
      } else {
        navigate(`/noticias/${slug}`);
      }
    }, 520);
  };

  const currentNotice = noticiasData[currentIndex];
  const isCarouselZooming = zoomingSlug === currentNotice.slug;

  return (
    <main>
      <section className="intro">
        <h1><strong>FOFOCAS DO SERVIDOR!</strong></h1>
        <p>
          Seja bem-vindo ao portal oficial das novidades, transferências e tretas do cenário competitivo de Valorant! Este espaço centraliza tudo o que movimenta a comunidade e os campeonatos: desde mudanças drásticas nos elencos das grandes organizações até os bastidores, crises e momentos marcantes do VCT.
        </p>
      </section>

      {/* Carrossel Estilizado com Botões Redondos e Animação de Zoom ao Abrir */}
      <section className="news-carousel-section">
        <div className={`news-carousel-card ${isCarouselZooming ? 'zoom-forward' : ''}`}>
          {/* Container da Imagem onde os botões ficam centralizados */}
          <div className="news-carousel-image-box">
            <button
              type="button"
              className="news-carousel-nav-btn prev"
              onClick={prevSlide}
              aria-label="Notícia Anterior"
            >
              <ChevronLeft size={26} strokeWidth={2.5} />
            </button>

            <a
              href={`/noticias/${currentNotice.slug}`}
              onClick={(e) => abrirNoticiaComZoom(e, currentNotice.slug)}
              className="news-carousel-img-link"
            >
              <img
                src={currentNotice.img}
                alt={currentNotice.titulo}
                className="news-carousel-img"
                style={{ viewTransitionName: 'noticia-capa-hero' }}
              />
              <div className="news-carousel-badge">{currentNotice.categoria}</div>
            </a>

            <button
              type="button"
              className="news-carousel-nav-btn next"
              onClick={nextSlide}
              aria-label="Próxima Notícia"
            >
              <ChevronRight size={26} strokeWidth={2.5} />
            </button>
          </div>

          {/* Conteúdo abaixo da imagem */}
          <div className="news-carousel-body">
            <a
              href={`/noticias/${currentNotice.slug}`}
              onClick={(e) => abrirNoticiaComZoom(e, currentNotice.slug)}
              style={{ textDecoration: 'none' }}
            >
              <h3 className="news-carousel-title">{currentNotice.titulo}</h3>
            </a>
            <p className="news-carousel-summary">{currentNotice.resumo}</p>
            <a
              href={`/noticias/${currentNotice.slug}`}
              onClick={(e) => abrirNoticiaComZoom(e, currentNotice.slug)}
              className="btn-vava news-read-btn"
            >
              Ler Matéria Completa →
            </a>
          </div>

          {/* Indicadores (Dots) */}
          <div className="news-carousel-dots">
            {noticiasData.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`news-dot ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para notícia ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Grade com Todas as Notícias */}
      <section style={{ marginTop: '35px' }}>
        <h2>Todas as Notícias & Relatos</h2>
        <div className="container-cards" style={{ marginTop: '15px' }}>
          {noticiasData.map((n) => (
            <div key={n.id} className={`card ${zoomingSlug === n.slug ? 'zoom-forward-card' : ''}`}>
              <a
                href={`/noticias/${n.slug}`}
                onClick={(e) => abrirNoticiaComZoom(e, n.slug)}
                className="card-link"
              >
                <span style={{ color: '#42f5c0', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                  {n.categoria}
                </span>
                <h3 style={{ margin: '8px 0', fontSize: '1.1rem' }}>{n.titulo}</h3>
                <p style={{ fontSize: '0.85rem' }}>{n.resumo}</p>
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
