import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import WikiAgentes from './pages/WikiAgentes';
import Tracker from './pages/Tracker';
import ReclameAqui from './pages/ReclameAqui';
import Companheiros from './pages/Companheiros';
import Clipes from './pages/Clipes';
import Noticias from './pages/Noticias';
import NoticiaDetalhe from './pages/NoticiaDetalhe';
import Contatos from './pages/Contatos';

import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agentes" element={<WikiAgentes />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/reclame-aqui" element={<ReclameAqui />} />
        <Route path="/companheiros" element={<Companheiros />} />
        <Route path="/clipes" element={<Clipes />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/noticias/:slug" element={<NoticiaDetalhe />} />
        <Route path="/contatos" element={<Contatos />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
