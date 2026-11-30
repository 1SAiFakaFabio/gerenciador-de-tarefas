// Insere dados de exemplo. Só grava nas coleções que estiverem vazias.
require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const conectarBanco = require('../src/config/database');
const Usuario = require('../src/models/Usuario');
const Projeto = require('../src/models/Projeto');
const Tarefa = require('../src/models/Tarefa');
const { hoje } = require('../src/utils/formatadores');

// Data relativa a hoje (negativo = passado)
const emDias = (dias) => new Date(hoje().getTime() + dias * 24 * 60 * 60 * 1000);

const dados = [
  [Usuario, [
    { nome: 'Ana Exemplo', email: 'ana@exemplo.com', cargo: 'Coordenadora', perfil: 'Administrador' },
    { nome: 'Bruno Exemplo', email: 'bruno@exemplo.com', cargo: 'Desenvolvedor', perfil: 'Colaborador' },
    { nome: 'Carla Exemplo', email: 'carla@exemplo.com', cargo: 'Designer', perfil: 'Gerente' },
  ]],
  [Projeto, [
    { nome: 'Portal acadêmico', descricao: 'Novo portal para os alunos.', responsavel: 'Ana Exemplo', status: 'Em andamento', dataInicio: emDias(-30), dataFim: emDias(60) },
    { nome: 'Aplicativo de eventos', descricao: 'Divulgação e inscrição em eventos.', responsavel: 'Carla Exemplo', status: 'Planejado', dataInicio: emDias(15) },
  ]],
  [Tarefa, [
    { titulo: 'Criar protótipo das telas', projeto: 'Portal acadêmico', responsavel: 'Carla Exemplo', prioridade: 'Alta', status: 'Concluída', prazo: emDias(-10) },
    { titulo: 'Modelar o banco de dados', projeto: 'Portal acadêmico', responsavel: 'Bruno Exemplo', prioridade: 'Alta', status: 'Em andamento', prazo: emDias(-2) },
    { titulo: 'Escrever a documentação', projeto: 'Portal acadêmico', responsavel: 'Ana Exemplo', prioridade: 'Baixa', status: 'Pendente', prazo: emDias(20) },
    { titulo: 'Levantar requisitos', projeto: 'Aplicativo de eventos', responsavel: 'Carla Exemplo', prioridade: 'Média', status: 'Pendente', prazo: emDias(7) },
  ]],
];

async function popular() {
  try {
    await conectarBanco();
    for (const [Model, registros] of dados) {
      if (await Model.countDocuments()) {
        console.log(`${Model.modelName}: já existem registros, nada foi inserido.`);
      } else {
        await Model.insertMany(registros);
        console.log(`${Model.modelName}: ${registros.length} registros inseridos.`);
      }
    }
  } catch (erro) {
    console.error('Erro ao inserir dados:', erro.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

popular();
