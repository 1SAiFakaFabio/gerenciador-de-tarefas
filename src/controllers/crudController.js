const mongoose = require('mongoose');
const { montarFiltro } = require('../utils/filtros');

/**
 * Gera as ações de CRUD de uma entidade, evitando repetir o mesmo código
 * para usuários, projetos e tarefas.
 */
function criarCrudController({
  Model,
  pasta, // nome da pasta das views e início da URL
  nome, // nome exibido no título das páginas
  campos, // campos que o formulário pode gravar
  filtros, // configuração da pesquisa
  opcoes = {}, // listas usadas nos <select>
  mensagemDuplicado,
}) {
  // Copia somente os campos permitidos enviados pelo formulário
  function lerFormulario(body = {}) {
    const dados = {};
    for (const campo of campos) {
      if (body[campo] !== undefined) {
        dados[campo] = typeof body[campo] === 'string' ? body[campo] : '';
      }
    }
    return dados;
  }

  // Converte um registro do banco para os valores usados nos campos HTML
  function paraFormulario(registro) {
    const valores = {};
    for (const campo of campos) {
      const valor = registro[campo];
      if (valor instanceof Date) valores[campo] = valor.toISOString().slice(0, 10);
      else valores[campo] = valor === undefined || valor === null ? '' : String(valor);
    }
    return valores;
  }

  async function buscarRegistro(id) {
    const registro = mongoose.isValidObjectId(id) ? await Model.findById(id) : null;
    if (!registro) {
      const erro = new Error('Registro não encontrado.');
      erro.status = 404;
      throw erro;
    }
    return registro;
  }

  function exibirFormulario(res, { id = null, valores, erros = {} }) {
    res.render(`${pasta}/formulario`, {
      titulo: id ? `Editar ${nome}` : `Cadastrar ${nome}`,
      acao: id ? `/${pasta}/${id}?_method=PUT` : `/${pasta}`,
      valores,
      erros,
      opcoes,
    });
  }

  // Traduz erros de validação para mensagens exibidas no formulário
  function lerErros(erro) {
    if (erro.name === 'ValidationError') {
      return Object.fromEntries(
        Object.entries(erro.errors).map(([campo, detalhe]) => [campo, detalhe.message])
      );
    }
    if (erro.code === 11000) {
      const campo = Object.keys(erro.keyPattern || {})[0] || 'geral';
      return { [campo]: mensagemDuplicado || 'Já existe um registro com este valor.' };
    }
    return null;
  }

  // Grava o registro; se houver erro de validação, volta ao formulário
  async function salvar(res, registro, { id, dados, mensagem }) {
    try {
      registro.set(dados);
      await registro.save();
      res.redirect(`/${pasta}?msg=${mensagem}`);
    } catch (erro) {
      const erros = lerErros(erro);
      if (!erros) throw erro;
      res.status(422);
      exibirFormulario(res, { id, valores: dados, erros });
    }
  }

  return {
    async listar(req, res) {
      const { filtro, valores } = montarFiltro(req.query, filtros);
      const registros = await Model.find(filtro).sort({ createdAt: -1 });
      res.render(`${pasta}/listar`, { registros, filtros: valores, opcoes });
    },

    novo(req, res) {
      exibirFormulario(res, { valores: paraFormulario(new Model()) });
    },

    async criar(req, res) {
      await salvar(res, new Model(), { dados: lerFormulario(req.body), mensagem: 'criado' });
    },

    async detalhes(req, res) {
      const registro = await buscarRegistro(req.params.id);
      res.render(`${pasta}/detalhes`, { registro });
    },

    async editar(req, res) {
      const registro = await buscarRegistro(req.params.id);
      exibirFormulario(res, { id: registro.id, valores: paraFormulario(registro) });
    },

    async atualizar(req, res) {
      const registro = await buscarRegistro(req.params.id);
      const dados = { ...paraFormulario(registro), ...lerFormulario(req.body) };
      await salvar(res, registro, { id: registro.id, dados, mensagem: 'atualizado' });
    },

    async excluir(req, res) {
      const registro = await buscarRegistro(req.params.id);
      await registro.deleteOne();
      res.redirect(`/${pasta}?msg=excluido`);
    },
  };
}

module.exports = criarCrudController;
