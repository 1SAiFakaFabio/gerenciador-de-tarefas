const Usuario = require('../models/Usuario');
const criarCrudController = require('./crudController');

module.exports = criarCrudController({
  Model: Usuario,
  pasta: 'usuarios',
  nome: 'usuário',
  campos: ['nome', 'email', 'cargo', 'perfil', 'ativo'],
  filtros: {
    camposTexto: ['nome', 'email', 'cargo'],
    camposExatos: { perfil: Usuario.PERFIS, ativo: ['true', 'false'] },
  },
  opcoes: { perfis: Usuario.PERFIS },
  mensagemDuplicado: 'Já existe um usuário com este e-mail.',
});
