const path = require('path');
const express = require('express');
const methodOverride = require('method-override');

const rotas = require('./routes');
const formatadores = require('./utils/formatadores');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Funções disponíveis em todas as páginas
Object.assign(app.locals, formatadores);

const MENSAGENS = {
  criado: 'Registro cadastrado com sucesso.',
  atualizado: 'Registro atualizado com sucesso.',
  excluido: 'Registro excluído com sucesso.',
};

app.use((req, res, next) => {
  res.locals.rotaAtual = req.path;
  res.locals.mensagem = Object.hasOwn(MENSAGENS, req.query.msg) ? MENSAGENS[req.query.msg] : null;
  next();
});

app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: false }));
// Permite que formulários HTML usem PUT e DELETE (?_method=PUT)
app.use(methodOverride('_method'));

app.use('/', rotas);

// Página não encontrada
app.use((req, res) => {
  res.status(404).render('erro', { codigo: 404, texto: 'Página não encontrada.' });
});

// Tratamento geral de erros
app.use((erro, req, res, next) => {
  const codigo = erro.status || 500;
  if (codigo >= 500) console.error(erro);

  res.status(codigo).render('erro', {
    codigo,
    texto: codigo === 404 ? 'Registro não encontrado.' : 'Ocorreu um erro ao processar a solicitação.',
  });
});

module.exports = app;
