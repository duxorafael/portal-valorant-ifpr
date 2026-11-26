import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/" className="logo-link">
          <img
            src="/assets/drex-logo.png"
            alt="Logo Drex"
            className="header-logo"
          />
        </Link>
        <ul>
          <li><NavLink to="/" end>Início</NavLink></li>
          <li><NavLink to="/agentes">Wiki Agentes</NavLink></li>
          <li><NavLink to="/tracker">Meu Rank!</NavLink></li>
          <li><NavLink to="/reclame-aqui">Reclame Aqui</NavLink></li>
          <li><NavLink to="/companheiros">Os ruim de mira</NavLink></li>
          <li><NavLink to="/clipes">Clipes</NavLink></li>
          <li><NavLink to="/noticias">News</NavLink></li>
          <li><NavLink to="/contatos">Contatos</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}
