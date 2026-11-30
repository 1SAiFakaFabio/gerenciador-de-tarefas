const CORES = {
  // Status
  'Planejado': 'info',
  'Pendente': 'secondary',
  'Em andamento': 'primary',
  'Pausado': 'warning',
  'Concluído': 'success',
  'Concluída': 'success',
  // Prioridades
  'Baixa': 'success',
  'Média': 'warning',
  'Alta': 'danger',
  // Perfis
  'Administrador': 'dark',
  'Gerente': 'primary',
  'Colaborador': 'secondary',
};

// Datas sem horário são gravadas em UTC, por isso são exibidas em UTC
function formatarData(data) {
  return data ? new Date(data).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : '—';
}

function formatarDataHora(data) {
  return data ? new Date(data).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }) : '—';
}

// Dia de hoje (horário de Brasília) no mesmo formato das datas gravadas
function hoje() {
  const dia = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
  return new Date(`${dia}T00:00:00Z`);
}

function estaAtrasada(tarefa) {
  return Boolean(tarefa.prazo) && tarefa.status !== 'Concluída' && new Date(tarefa.prazo) < hoje();
}

function corDe(valor) {
  return CORES[valor] || 'secondary';
}

module.exports = { formatarData, formatarDataHora, hoje, estaAtrasada, corDe };
