const mongoose = require('mongoose');

const PERFIS = ['Administrador', 'Gerente', 'Colaborador'];

const usuarioSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'Informe o nome.'],
      trim: true,
      maxlength: [100, 'O nome deve ter no máximo 100 caracteres.'],
    },
    email: {
      type: String,
      required: [true, 'Informe o e-mail.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Informe um e-mail válido.'],
    },
    cargo: {
      type: String,
      trim: true,
      maxlength: [80, 'O cargo deve ter no máximo 80 caracteres.'],
    },
    perfil: {
      type: String,
      enum: { values: PERFIS, message: 'Perfil inválido.' },
      default: 'Colaborador',
    },
    ativo: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Usuario = mongoose.model('Usuario', usuarioSchema);
Usuario.PERFIS = PERFIS;

module.exports = Usuario;
