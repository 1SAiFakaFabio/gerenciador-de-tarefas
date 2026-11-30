const mongoose = require('mongoose');

const STATUS = ['Planejado', 'Em andamento', 'Pausado', 'Concluído'];

const projetoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'Informe o nome do projeto.'],
      trim: true,
      maxlength: [100, 'O nome deve ter no máximo 100 caracteres.'],
    },
    descricao: {
      type: String,
      trim: true,
      maxlength: [1000, 'A descrição deve ter no máximo 1000 caracteres.'],
    },
    responsavel: {
      type: String,
      trim: true,
      maxlength: [100, 'O responsável deve ter no máximo 100 caracteres.'],
    },
    status: {
      type: String,
      enum: { values: STATUS, message: 'Status inválido.' },
      default: 'Planejado',
    },
    dataInicio: { type: Date, cast: 'Data de início inválida.' },
    dataFim: { type: Date, cast: 'Data de término inválida.' },
  },
  { timestamps: true }
);

// A data de término não pode ser anterior à data de início
projetoSchema.pre('validate', function () {
  if (this.dataInicio && this.dataFim && this.dataFim < this.dataInicio) {
    this.invalidate('dataFim', 'O término não pode ser anterior ao início.');
  }
});

const Projeto = mongoose.model('Projeto', projetoSchema);
Projeto.STATUS = STATUS;

module.exports = Projeto;
