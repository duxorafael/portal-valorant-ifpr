import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Gamepad2,
  GraduationCap,
  Briefcase,
  Copy,
  Check,
  ExternalLink,
  Cpu,
  Monitor,
  Headphones
} from 'lucide-react';

/*---------------------------------------------------ICONES DAS REDES---------------------------------------------------*/
const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const InstagramIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitchIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
  </svg>
);

export default function Contatos() {
  const [copiado, setCopiado] = useState(false);

  const email = 'duxorafael@gmail.com';
  const githubUser = 'duxorafael';
  const instaUser = 'duxorafael';
  const twitchUser = 'duxorafael';

  const copiarEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const hardwareSpecs = [
    { label: 'Processador', value: 'AMD Ryzen 7 5800X3D' },
    { label: 'Cooler', value: 'Air Cooler customizado de 6 heatpipes' },
    { label: 'Placa-Mãe', value: 'Gigabyte B550M AORUS ELITE' },
    { label: 'Placa de Vídeo', value: 'ASUS AMD Radeon RX 5600 XT (Triple-Fan, 6 GB)' },
    { label: 'Memória RAM', value: '16 GB Gloway DDR4' },
    { label: 'Armazenamento', value: 'SSD NVMe M.2 de 1 TB' },
    { label: 'Fonte', value: 'XPG Pylon 450W' },
  ];

  const monitorSpecs = [
    { label: 'Monitores', value: 'SuperFrame Vision 24" Full HD, IPS, 165Hz, 1ms, FreeSync + 2º monitor SuperFrame Vision' },
    { label: 'Suporte de Monitor', value: 'Braço articulado duplo a gás Zinnia Nimbo 210' },
  ];

  const perifericosSpecs = [
    { label: 'Mouse', value: 'Logitech G502 Hero (com skates Tiger Ice e cabo Paracord Pro)' },
    { label: 'Teclado', value: 'Mecânico T-Dagger Corvette' },
    { label: 'Headset', value: 'Corsair Void Elite Wireless RGB 7.1' },
  ];

  return (
    <main>
      <div className="profile-container">
        {/* Banner Hero do Desenvolvedor */}
        <section className="profile-hero">
          <div className="profile-avatar-wrap">
            <img
              src="/assets/foto do dev.jpeg"
              alt="Alexandre (Drex)"
              className="profile-avatar"
            />
            <span className="profile-status-badge">
              <span className="profile-status-dot"></span>
              DEV & RADIANTE TOP #14
            </span>
          </div>

          <div className="profile-details">
            <div className="profile-title">
              <h1>Alexandre</h1>
              <span className="alias">/ Drex</span>
            </div>

            <p style={{ margin: 0, color: '#c8c2b9', lineHeight: '1.6' }}>
              Essa pequena pessoa na foto sou eu (Drex): o desenvolvedor por trás das linhas de código deste site e a mesma pessoa que odeia esse jogo. Atualmente, estou ralando no curso de Bacharelado em Ciência da Computação (BCC) no IFPR Pinhais e dividindo meu tempo com o estágio em Robótica na SEMED. Entre a faculdade, o trabalho e os compromissos da rotina, sobram poucas horas no dia que eu teimosamente ainda gasto passando raiva no Valorant.
            </p>
          </div>
        </section>

        {/* Grade de Conexões & Redes Sociais */}
        <section>
          <h2>Minhas Redes & Contatos</h2>
          <p style={{ marginBottom: '20px' }}>
            Fique à vontade para me mandar uma mensagem, trocar ideia sobre projetos ou me chamar pra fechar um lobby:
          </p>

          <div className="social-grid">
            {/* GitHub */}
            <div className="social-card github">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <GithubIcon size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Repositórios & Código</span>
                  <h3>GitHub</h3>
                </div>
              </div>
              <div className="social-handle">
                github.com/{githubUser}
              </div>
              <div className="social-actions">
                <a
                  href={`https://github.com/${githubUser}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <ExternalLink size={16} /> Acessar GitHub
                </a>
              </div>
            </div>

            {/* E-mail */}
            <div className="social-card email">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <Mail size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Contato Direto</span>
                  <h3>E-mail</h3>
                </div>
              </div>
              <div className="social-handle">
                {email}
              </div>
              <div className="social-actions">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                  style={{ flex: 1 }}
                >
                  <Mail size={16} /> Enviar
                </a>
                <button
                  onClick={copiarEmail}
                  className="btn-social-action"
                  style={{
                    backgroundColor: '#1f2730',
                    color: copiado ? '#42f5c0' : '#ece8e1',
                    border: '1px solid #3b444e'
                  }}
                  title="Copiar endereço de e-mail"
                >
                  {copiado ? <Check size={16} /> : <Copy size={16} />}
                  {copiado ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>

            {/* Instagram */}
            <div className="social-card instagram">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <InstagramIcon size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Rede Social</span>
                  <h3>Instagram</h3>
                </div>
              </div>
              <div className="social-handle">
                @{instaUser}
              </div>
              <div className="social-actions">
                <a
                  href={`https://instagram.com/${instaUser}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <ExternalLink size={16} /> Seguir no Insta
                </a>
              </div>
            </div>

            {/* Twitch */}
            <div className="social-card twitch">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <TwitchIcon size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Lives & Gameplay</span>
                  <h3>Twitch</h3>
                </div>
              </div>
              <div className="social-handle">
                twitch.tv/{twitchUser}
              </div>
              <div className="social-actions">
                <a
                  href={`https://www.twitch.tv/${twitchUser}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <ExternalLink size={16} /> Acompanhar Canal
                </a>
              </div>
            </div>

            {/* Riot Games / Valorant */}
            <div className="social-card valorant">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <Gamepad2 size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Perfil de Jogo</span>
                  <h3>Riot ID (Valorant)</h3>
                </div>
              </div>
              <div className="social-handle">
                Drex#Nay0o (Radiante Top #14)
              </div>
              <div className="social-actions">
                <Link
                  to="/tracker"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <Gamepad2 size={16} /> Ver no Tracker
                </Link>
              </div>
            </div>

            {/* Formação Acadêmica */}
            <div className="social-card ifpr">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <GraduationCap size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Graduação</span>
                  <h3>IFPR Campus Pinhais</h3>
                </div>
              </div>
              <div className="social-handle">
                Ciência da Computação (BCC)
              </div>
              <div className="social-actions">
                <a
                  href="https://ifpr.edu.br/pinhais/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <ExternalLink size={16} /> Graduando (4º Período)
                </a>
              </div>
            </div>

            {/* Atuação Profissional */}
            <div className="social-card semed">
              <div className="social-card-header">
                <div className="social-icon-box">
                  <Briefcase size={24} />
                </div>
                <div className="social-info">
                  <span className="social-type">Atuação / Estágio</span>
                  <h3>SEMED Pinhais</h3>
                </div>
              </div>
              <div className="social-handle">
                Robótica Educacional & Hardware
              </div>
              <div className="social-actions">
                <a
                  href="https://pinhais.atende.net/subportal/secretaria-municipal-de-educacao"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-social-action"
                >
                  <ExternalLink size={16} /> Estagiário de Robótica
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Seção: Meu Setup & Periféricos */}
        <section className="setup-section">
          <h2>🖥️ Meu Setup & Periféricos</h2>
          <p style={{ marginBottom: '20px' }}>
            A máquina e os equipamentos responsáveis por rodar os projetos da faculdade e tankar os 165Hz no Valorant:
          </p>

          <div className="setup-grid">
            {/* Hardware Principal */}
            <div className="setup-card">
              <div className="setup-card-header">
                <div className="setup-icon-box hardware">
                  <Cpu size={22} />
                </div>
                <h3>⚙️ Hardware (PC)</h3>
              </div>
              <ul className="setup-list">
                {hardwareSpecs.map((item, idx) => (
                  <li key={idx}>
                    <span className="setup-label">{item.label}:</span>
                    <span className="setup-val">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coluna Direita: Monitores + Periféricos */}
            <div className="setup-col-stack">
              {/* Monitores */}
              <div className="setup-card">
                <div className="setup-card-header">
                  <div className="setup-icon-box monitor">
                    <Monitor size={22} />
                  </div>
                  <h3>🖥️ Monitores & Suporte</h3>
                </div>
                <ul className="setup-list">
                  {monitorSpecs.map((item, idx) => (
                    <li key={idx}>
                      <span className="setup-label">{item.label}:</span>
                      <span className="setup-val">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Periféricos & Áudio */}
              <div className="setup-card">
                <div className="setup-card-header">
                  <div className="setup-icon-box peripherals">
                    <Headphones size={22} />
                  </div>
                  <h3>🎧 Periféricos & Áudio</h3>
                </div>
                <ul className="setup-list">
                  {perifericosSpecs.map((item, idx) => (
                    <li key={idx}>
                      <span className="setup-label">{item.label}:</span>
                      <span className="setup-val">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
