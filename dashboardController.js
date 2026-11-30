const Usuario = require('../models/Usuario');
const Projeto = require('../models/Projeto');
const Tarefa = require('../models/Tarefa');

async function exibirDashboard(req, res) {
  const [totalUsuarios, totalProjetos, totalTarefas, porStatus, proximasTarefas, projetosRecentes] =
    await Promise.all([
      Usuario.countDocuments(),
      Projeto.countDocuments(),
      Tarefa.countDocuments(),
      Promise.all(
        Tarefa.STATUS.map(async (status) => ({
          status,
          total: await Tarefa.countDocuments({ status }),
        }))
      ),
      // Tarefas abertas com os prazos mais próximos (inclui as atrasadas)
      Tarefa.find({ status: { $ne: 'Concluída' }, prazo: { $ne: null } })
        .sort({ prazo: 1 })
        .limit(5),
      Projeto.find().sort({ createdAt: -1 }).limit(5),
    ]);

  res.render('dashboard/index', {
    totalUsuarios,
    totalProjetos,
    totalTarefas,
    porStatus,
    proximasTarefas,
    projetosRecentes,
  });
}

module.exports = { exibirDashboard };
