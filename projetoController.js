const Projeto = require('../models/Projeto');
const criarCrudController = require('./crudController');

module.exports = criarCrudController({
  Model: Projeto,
  pasta: 'projetos',
  nome: 'projeto',
  campos: ['nome', 'descricao', 'responsavel', 'status', 'dataInicio', 'dataFim'],
  filtros: {
    camposTexto: ['nome', 'descricao', 'responsavel'],
    camposExatos: { status: Projeto.STATUS },
  },
  opcoes: { status: Projeto.STATUS },
});
