# 🎮 Portal & Tracker Valorant (Full-Stack)

> **Projeto Final de Desenvolvimento Web — IFPR Campus Pinhais**  
> **Desenvolvedor:** Alexandre

---

## 📌 Sobre o Projeto

O **Portal & Tracker Valorant** é uma aplicação web completa desenvolvida com arquitetura cliente-servidor (**Full-Stack**), integrando front-end em framework moderno, back-end estruturado em Node.js com Express e banco de dados relacional SQLite com persistência real.

### Principais Módulos & Recursos:
1. **Mini Wiki dos Agentes:** Catálogo em tempo real com todos os 29 agentes jogáveis do Valorant, consumindo a API oficial da comunidade (`valorant-api.com`), com filtros dinâmicos por função (Sentinela, Duelista, Controlador, Iniciador) e modal com descrição detalhada de cada habilidade em português.
2. **Tracker Competitivo ao Vivo:** Busca aberta de qualquer jogador por Riot ID (`Nick#Tag`), intermediada com segurança pelo backend via HenrikDev API, exibindo Rank atual, RR, saldo da última partida, K/D, taxa de HS% e posicionamento visual dinâmico na régua de elos.
3. **Persistência de Histórico de Buscas:** O banco de dados registra automaticamente as últimas consultas realizadas para acesso rápido.
4. **Mural "Reclame Aqui" Interativo:** Sistema com formulário em que os usuários podem registrar indignações e desabafos sobre matchmaking, bugs e nerfs, persistindo as postagens e permitindo curtidas ("Tamo Junto") no banco SQLite.
5. **Companheiros ("Os ruim de mira"):** Explicação das regras de restrição de elo/5-stack competitiva e perfil dos membros do squad.
6. **Clipes & Destaques:** Galeria responsiva de jogadas e setups.
7. **News do VCT:** Carrossel interativo com os principais acontecimentos do cenário competitivo de eSports.
8. **Contatos:** Apresentação pessoal e acadêmica do desenvolvedor (IFPR e SEMED).

---

## 🛠️ Tecnologias Utilizadas

### Front-end:
* **React 19** com **Vite** (Framework SPA moderno e veloz).
* **React Router Dom** para roteamento de páginas sem recarregar a tela.
* **CSS3 Customizado** com tema escuro.

### Back-end:
* **Node.js** com framework **Express**.
* **CORS** e **Dotenv** para variáveis de ambiente seguras.
* **Segurança de API Key:** A chave da HenrikDev API fica 100% blindada no servidor, nunca sendo exposta ao navegador do cliente.
* **Cache em Memória:** Para otimização de requisições de agentes.

### Banco de Dados:
* **SQLite** (gerenciado via `better-sqlite3`).
* Armazenado localmente em `server/database.sqlite`.
* Tabelas:
  - `historico_buscas` (nick, tag, rank_nome, rr, elo, data_consulta).
  - `reclamacoes` (autor, categoria, titulo, mensagem, likes, criado_em).

---

## 🚀 Como Executar o Projeto

### Pré-requisitos:
* **Node.js** instalado (versão 18 ou superior).

### Passo Único (Execução Integrada):
Na pasta raiz do projeto, instale as dependências (o `postinstall` já instala automaticamente o `server` e o `client`) e inicie o ambiente com:

```bash
# 1. Instalar todas as dependências (raiz, server e client)
npm install

# 2. Iniciar Front-end e Back-end juntos
npm run dev
```

*(Opcional: caso deseje usar sua própria chave da HenrikDev API, crie um arquivo `server/.env` baseado no modelo `PORT=3001` e `HENRIK_API_KEY=sua_chave`.)*

* **Front-end:** [http://localhost:5173](http://localhost:5173)
* **Back-end API:** [http://localhost:3001](http://localhost:3001)

---

## 🔌 Principais Endpoints da API

* `GET /api/health` — Status de operação do servidor.
* `GET /api/agentes` — Lista todos os agentes em português com cache de 1h.
* `GET /api/tracker/:nick/:tag` — Consulta e calcula estatísticas de jogador e registra no histórico.
* `GET /api/tracker/historico` — Retorna as buscas salvas no SQLite.
* `GET /api/reclamacoes` — Lista todas as mensagens do mural.
* `POST /api/reclamacoes` — Grava uma nova reclamação no banco.
* `POST /api/reclamacoes/:id/like` — Incrementa o contador de curtidas de um post.

---