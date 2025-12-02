/* --- dashboard.js --- */
/* Lógica Principal do Dashboard - Redesign */

document.addEventListener('DOMContentLoaded', () => {
  initCharts();
  renderTransactionsTable();
  // renderActivityList(); // Removed as it's not in the new layout

  // Simula atualizações em tempo real
  setInterval(simulateLiveUpdates, 5000);
});

/* --- Gráficos (Chart.js) --- */
let revenueChartInstance = null;

function initCharts() {
  // 1. Gráfico de Evolução Financeira (Linhas Curvas com Área)
  const canvasRevenue = document.getElementById('revenueChart');
  if (!canvasRevenue) return; // Evita erro se o canvas não existir

  const ctxRevenue = canvasRevenue.getContext('2d');

  // Gradiente para o Verde (Receitas)
  const gradientGreen = ctxRevenue.createLinearGradient(0, 0, 0, 400);
  gradientGreen.addColorStop(0, 'rgba(0, 184, 148, 0.4)');
  gradientGreen.addColorStop(1, 'rgba(0, 184, 148, 0.0)');

  // Atualiza o background do dataset 0 para usar o gradiente
  MockData.revenueData.datasets[0].backgroundColor = gradientGreen;

  revenueChartInstance = new Chart(ctxRevenue, {
    type: 'line',
    data: MockData.revenueData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          position: 'top',
          labels: { usePointStyle: true, boxWidth: 8 }
        },
        tooltip: {
          backgroundColor: '#fff',
          titleColor: '#2d3436',
          bodyColor: '#636e72',
          borderColor: '#dfe6e9',
          borderWidth: 1,
          padding: 10,
          displayColors: true
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#f1f2f6', borderDash: [5, 5] },
          ticks: { color: '#b2bec3', font: { size: 11 } }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#b2bec3', font: { size: 11 } }
        }
      }
    }
  });

  // 2. Gráfico de Distribuição (Doughnut)
  const canvasDept = document.getElementById('departmentChart');
  if (!canvasDept) return;

  const ctxDept = canvasDept.getContext('2d');
  new Chart(ctxDept, {
    type: 'doughnut',
    data: {
      labels: MockData.departmentData.labels,
      datasets: [{
        data: MockData.departmentData.data,
        backgroundColor: MockData.departmentData.colors,
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            usePointStyle: true,
            boxWidth: 10,
            padding: 15,
            font: { size: 11 }
          }
        }
      },
      cutout: '65%'
    }
  });
}

/* --- Renderização de Tabelas --- */
function renderTransactionsTable() {
  const tbody = document.getElementById('transactions-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  MockData.transactions.forEach(t => {
    const user = MockData.users[t.userIndex];
    const statusLabel = t.status === 'completed' ? 'Concluído' :
      t.status === 'pending' ? 'Pendente' : 'Falha';

    const row = `
      <tr>
        <td>
          <div class="user-cell">
            <div class="user-avatar">${user.avatar}</div>
            <div>
              <div style="font-weight: 600;">${user.name}</div>
              <div style="font-size: 0.75rem; color: var(--color-text-muted);">${user.role}</div>
            </div>
          </div>
        </td>
        <td>${t.type}</td>
        <td>${t.date}</td>
        <td>
          <span class="status-badge ${t.status}">${statusLabel}</span>
        </td>
        <td>
          <button class="btn-text">Detalhes</button>
        </td>
      </tr>
    `;
    tbody.insertAdjacentHTML('beforeend', row);
  });
}

/* --- Lista de Atividades (Removido no Redesign) --- */
/* function renderActivityList() { ... } */

/* --- Simulação de "Live Updates" --- */
function simulateLiveUpdates() {
  // Atualiza aleatoriamente um valor no gráfico de Receitas
  if (revenueChartInstance) {
    const dataset = revenueChartInstance.data.datasets[0].data;
    const lastIndex = dataset.length - 1;
    const lastValue = dataset[lastIndex];
    const newValue = lastValue + (Math.floor(Math.random() * 2000) - 1000);

    dataset[lastIndex] = newValue;
    revenueChartInstance.update('none');

    // Atualiza também o card de Receitas
    const kpiReceitas = document.getElementById('kpi-receitas');
    if (kpiReceitas) {
      kpiReceitas.innerText = `R$ ${newValue.toLocaleString('pt-BR')},00`;
    }
  }

  // Simula nova transação aleatória (10% de chance a cada ciclo)
  if (Math.random() > 0.7) {
    addNewRandomTransaction();
  }
}

function addNewRandomTransaction() {
  const users = MockData.users;
  const randomUser = users[Math.floor(Math.random() * users.length)];
  const types = ['Reembolso', 'Salário', 'Serviço', 'Venda', 'Compra'];
  const randomType = types[Math.floor(Math.random() * types.length)];
  const amount = (Math.random() * 1000).toFixed(2).replace('.', ',');
  const statuses = ['completed', 'pending', 'failed'];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  const statusLabel = randomStatus === 'completed' ? 'Concluído' : randomStatus === 'pending' ? 'Pendente' : 'Falha';

  const tbody = document.getElementById('transactions-table-body');
  if (!tbody) return;

  const row = `
    <tr>
      <td>
        <div class="user-cell">
          <div class="user-avatar">${randomUser.avatar}</div>
          <div>
            <div style="font-weight: 600;">${randomUser.name}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">${randomUser.role}</div>
          </div>
        </div>
      </td>
      <td>${randomType}</td>
      <td>Agora</td>
      <td>
        <span class="status-badge ${randomStatus}">${statusLabel}</span>
      </td>
      <td>
        <button class="btn-text">Detalhes</button>
      </td>
    </tr>
  `;

  tbody.insertAdjacentHTML('afterbegin', row);
  if (tbody.children.length > 10) {
    tbody.lastElementChild.remove();
  }
}
