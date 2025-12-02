/* --- dados.js --- */
/* Dados Simulados - Redesign */

const MockData = {
  // Usuários para a tabela
  users: [
    { name: 'Ana Silva', role: 'Designer', avatar: 'AS' },
    { name: 'Bruno Costa', role: 'Desenvolvedor', avatar: 'BC' },
    { name: 'Carla Dias', role: 'Gerente RH', avatar: 'CD' },
    { name: 'Daniel Souza', role: 'Analista', avatar: 'DS' },
    { name: 'Elena Rocha', role: 'Marketing', avatar: 'ER' }
  ],

  // Transações recentes
  transactions: [
    { id: 1, userIndex: 0, type: 'Reembolso', date: 'Hoje, 10:30', amount: 'R$ 150,00', status: 'completed' },
    { id: 2, userIndex: 1, type: 'Salário', date: 'Hoje, 09:15', amount: 'R$ 4.500,00', status: 'completed' },
    { id: 3, userIndex: 2, type: 'Ajuste', date: 'Ontem', amount: 'R$ 0,00', status: 'pending' },
    { id: 4, userIndex: 3, type: 'Bônus', date: 'Ontem', amount: 'R$ 1.200,00', status: 'completed' },
    { id: 5, userIndex: 4, type: 'Reembolso', date: '28/11', amount: 'R$ 320,50', status: 'failed' }
  ],

  // Atividades recentes
  activities: [
    { title: 'Novo cadastro', desc: 'Roberto Almeida entrou na equipe.', time: '2 min atrás', icon: 'bi-person-plus-fill' },
    { title: 'Relatório gerado', desc: 'Relatório mensal de folha exportado.', time: '1h atrás', icon: 'bi-file-earmark-text-fill' },
    { title: 'Alerta de sistema', desc: 'Manutenção agendada para sexta.', time: '3h atrás', icon: 'bi-exclamation-circle-fill' }
  ],

  // Dados para Gráficos - Evolução Financeira (3 Linhas)
  revenueData: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    datasets: [
      {
        label: 'Receitas',
        data: [45000, 48000, 42000, 52000, 58000, 55000, 62000, 65000, 60000, 68000, 72000, 75000],
        borderColor: '#00b894', // Verde
        backgroundColor: 'rgba(0, 184, 148, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6
      },
      {
        label: 'Despesas',
        data: [30000, 32000, 35000, 31000, 38000, 36000, 40000, 42000, 39000, 41000, 43000, 45000],
        borderColor: '#d63031', // Vermelho
        backgroundColor: 'rgba(214, 48, 49, 0.05)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6
      },
      {
        label: 'Saldo',
        data: [15000, 16000, 7000, 21000, 20000, 19000, 22000, 23000, 21000, 27000, 29000, 30000],
        borderColor: '#0984e3', // Azul
        backgroundColor: 'rgba(9, 132, 227, 0.05)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  },

  // Dados para Gráficos - Distribuição (Cores da Imagem)
  departmentData: {
    labels: ['Vendas', 'Serviços', 'Marketing', 'Tecnologia', 'Operações', 'RH'],
    data: [30, 20, 15, 15, 10, 10],
    colors: [
      '#a55eea', // Roxo (Vendas)
      '#f50057', // Rosa (Serviços)
      '#2979ff', // Azul (Marketing)
      '#00b894', // Verde (Tecnologia)
      '#f0932b', // Laranja (Operações)
      '#d63031'  // Vermelho (RH)
    ]
  }
};
