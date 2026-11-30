const { Router } = require('express');

const criarRotasCrud = require('./crudRoutes');
const { exibirDashboard } = require('../controllers/dashboardController');
const usuarioController = require('../controllers/usuarioController');
const projetoController = require('../controllers/projetoController');
const tarefaController = require('../controllers/tarefaController');

const router = Router();

router.get('/', exibirDashboard);
router.use('/usuarios', criarRotasCrud(usuarioController));
router.use('/projetos', criarRotasCrud(projetoController));
router.use('/tarefas', criarRotasCrud(tarefaController));

module.exports = router;
