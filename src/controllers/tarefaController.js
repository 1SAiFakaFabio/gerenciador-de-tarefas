const Tarefa = require('../models/Tarefa');
const criarCrudController = require('./crudController');

module.exports = criarCrudController({
  Model: Tarefa,
  pasta: 'tarefas',
  nome: 'tarefa',
  campos: ['titulo', 'descricao', 'projeto', 'responsavel', 'prioridade', 'status', 'prazo'],
  filtros: {
    camposTexto: ['titulo', 'descricao', 'projeto', 'responsavel'],
    camposExatos: { status: Tarefa.STATUS, prioridade: Tarefa.PRIORIDADES },
  },
  opcoes: { status: Tarefa.STATUS, prioridades: Tarefa.PRIORIDADES },
});
