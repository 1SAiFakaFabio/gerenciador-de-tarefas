const mongoose = require('mongoose');

const PRIORIDADES = ['Baixa', 'Média', 'Alta'];
const STATUS = ['Pendente', 'Em andamento', 'Concluída'];

const tarefaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'Informe o título da tarefa.'],
      trim: true,
      maxlength: [120, 'O título deve ter no máximo 120 caracteres.'],
    },
    descricao: {
      type: String,
      trim: true,
      maxlength: [1000, 'A descrição deve ter no máximo 1000 caracteres.'],
    },
    projeto: {
      type: String,
      trim: true,
      maxlength: [100, 'O projeto deve ter no máximo 100 caracteres.'],
    },
    responsavel: {
      type: String,
      trim: true,
      maxlength: [100, 'O responsável deve ter no máximo 100 caracteres.'],
    },
    prioridade: {
      type: String,
      enum: { values: PRIORIDADES, message: 'Prioridade inválida.' },
      default: 'Média',
    },
    status: {
      type: String,
      enum: { values: STATUS, message: 'Status inválido.' },
      default: 'Pendente',
    },
    prazo: { type: Date, cast: 'Prazo inválido.' },
  },
  { timestamps: true }
);

const Tarefa = mongoose.model('Tarefa', tarefaSchema);
Tarefa.PRIORIDADES = PRIORIDADES;
Tarefa.STATUS = STATUS;

module.exports = Tarefa;
