const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, '../database.sqlite');
const db = new Database(dbPath);

// Habilita WAL mode para maior performance e concorrência
db.pragma('journal_mode = WAL');

// Inicializa tabelas
db.exec(`
  CREATE TABLE IF NOT EXISTS historico_buscas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nick TEXT NOT NULL,
    tag TEXT NOT NULL,
    rank_nome TEXT,
    rr INTEGER,
    elo INTEGER,
    data_consulta DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reclamacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    autor TEXT NOT NULL,
    categoria TEXT NOT NULL,
    titulo TEXT NOT NULL,
    mensagem TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Insere dados iniciais no mural de reclamações caso esteja vazio (mantendo o conteúdo original autoral do Ale!)
const countReclamacoes = db.prepare('SELECT COUNT(*) as total FROM reclamacoes').get();
if (countReclamacoes.total === 0) {
  const insert = db.prepare(`
    INSERT INTO reclamacoes (autor, categoria, titulo, mensagem, likes)
    VALUES (?, ?, ?, ?, ?)
  `);

  insert.run(
    'Drex',
    'matchmaking',
    'Matchmaking Desbalanceado',
    'Nada me tira mais do sério do que cair em uma partida que já parece perdida antes mesmo do primeiro tiro. Junta pessoas em níveis completamente diferentes e vira um teste de paciência.',
    12
  );

  insert.run(
    'Drex',
    'toxicidade',
    'Comunicação Tóxica',
    'Uma coisa é reclamar de uma jogada; outra é ser agressivo e desrespeitoso com o próprio time o jogo inteiro. Comunicação deveria ajudar a partida, não fazer todo mundo jogar em silêncio.',
    8
  );

  insert.run(
    'Drex',
    'bugs',
    'Bugs e Detecção de Mira',
    'Perder jogada porque a mira ou hitreg resolveu conhecer outra dimensão é desanimador. Fica difícil saber se errei o tiro ou se o jogo decidiu testar a minha fé.',
    15
  );

  insert.run(
    'Drex',
    'balanceamento',
    'Mataram meu boneco (Cypher)',
    'Depois de tantos nerfs, fios ficaram frágeis, câmera manjada, e meu careca marroquino favorito sofre. Eu só queria colocar uma armadilha em paz e ver alguém cair nela!',
    27
  );
}

module.exports = db;
