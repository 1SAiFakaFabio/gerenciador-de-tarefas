const { Router } = require('express');

// Define as mesmas rotas para qualquer entidade
function criarRotasCrud(controller) {
  const router = Router();

  router.get('/', controller.listar); // listagem e pesquisa
  router.get('/novo', controller.novo); // formulário de cadastro
  router.post('/', controller.criar); // grava o cadastro
  router.get('/:id', controller.detalhes); // visualização
  router.get('/:id/editar', controller.editar); // formulário de edição
  router.put('/:id', controller.atualizar); // grava a edição
  router.delete('/:id', controller.excluir); // exclusão

  return router;
}

module.exports = criarRotasCrud;
