// --- 1. DADOS SIMULADOS (Mocados) ---

// Lista de Colaboradores para o Select2
const colaboradores = [
  { id: 1, text: 'Ana Silva (RH)', setor: 'rh', cargo: 'Analista de RH', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-A' },
  { id: 2, text: 'Bruno Costa (TI)', setor: 'ti', cargo: 'Desenvolvedor Frontend', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-B' },
  { id: 3, text: 'Carla Dias (Financeiro)', setor: 'financeiro', cargo: 'Gerente Financeira', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-C' },
  { id: 4, text: 'Daniel Rocha (Vendas)', setor: 'vendas', cargo: 'Vendedor Sênior', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-D' },
  { id: 5, text: 'Eduarda Martins (Marketing)', setor: 'marketing', cargo: 'Analista de Marketing', gestor: 'Sabrina Moreira', gestorInitials: 'SM', avatarColor: 'color-A' },
  { id: 6, text: 'Felipe Santos (TI)', setor: 'ti', cargo: 'DevOps Engineer', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-B' },
  { id: 7, text: 'Gabriela Lima (RH)', setor: 'rh', cargo: 'Analista de RH', gestor: 'Olivia Cardoso', gestorInitials: 'OC', avatarColor: 'color-C' },
  { id: 8, text: 'Henrique Alves (Financeiro)', setor: 'financeiro', cargo: 'Analista Financeiro', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-D' },
  { id: 9, text: 'Isabela Ferreira (TI)', setor: 'ti', cargo: 'Product Owner', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-A' },
  { id: 10, text: 'João Pedro (TI)', setor: 'ti', cargo: 'Desenvolvedor Full Stack', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-B' },
  { id: 11, text: 'Kamila Souza (TI)', setor: 'ti', cargo: 'QA Tester', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-C' },
  { id: 12, text: 'Leonardo Dias (Vendas)', setor: 'vendas', cargo: 'Gerente Comercial', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-D' },
  { id: 13, text: 'Mariana Oliveira (Marketing)', setor: 'marketing', cargo: 'Social Media', gestor: 'Sabrina Moreira', gestorInitials: 'SM', avatarColor: 'color-A' },
  { id: 14, text: 'Nicolas Barbosa (TI)', setor: 'ti', cargo: 'Analista de Dados', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-B' },
  { id: 15, text: 'Olivia Cardoso (RH)', setor: 'rh', cargo: 'Coordenadora de RH', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-C' },
  { id: 16, text: 'Paulo Henrique (TI)', setor: 'ti', cargo: 'Desenvolvedor Mobile', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-D' },
  { id: 17, text: 'Queila Rodrigues (Marketing)', setor: 'marketing', cargo: 'Designer Gráfico', gestor: 'Sabrina Moreira', gestorInitials: 'SM', avatarColor: 'color-A' },
  { id: 18, text: 'Rafael Gomes (TI)', setor: 'ti', cargo: 'Analista de Suporte', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-B' },
  { id: 19, text: 'Sabrina Moreira (Marketing)', setor: 'marketing', cargo: 'Gerente de Marketing', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-C' },
  { id: 20, text: 'Thiago Araújo (TI)', setor: 'ti', cargo: 'Scrum Master', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-D' },
  { id: 21, text: 'Ursula Mendes (Financeiro)', setor: 'financeiro', cargo: 'Analista Contábil', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-A' },
  { id: 22, text: 'Vitor Nascimento (Vendas)', setor: 'vendas', cargo: 'Vendedor', gestor: 'Leonardo Dias', gestorInitials: 'LD', avatarColor: 'color-B' },
  { id: 23, text: 'Wanda Pereira (RH)', setor: 'rh', cargo: 'Assistente Administrativo', gestor: 'Olivia Cardoso', gestorInitials: 'OC', avatarColor: 'color-C' },
  { id: 24, text: 'Xavier Ribeiro (TI)', setor: 'ti', cargo: 'Arquiteto de Software', gestor: 'Marcus Silva', gestorInitials: 'MS', avatarColor: 'color-D' },
  { id: 25, text: 'Yasmin Torres (Financeiro)', setor: 'financeiro', cargo: 'Analista de BI', gestor: 'Julia Santos', gestorInitials: 'JS', avatarColor: 'color-A' }
];

// Lista de PDIs simulados
let pdis = [
  {
    id: 101,
    colaboradorId: 1,
    colaborador: 'Ana Silva (RH)',
    titulo: 'Melhoria em Comunicação Interpessoal',
    descricao: 'Foco no desenvolvimento de soft skills e feedback construtivo.',
    dataInicio: '2024-01-15',
    dataTermino: '2024-06-15',
    status: 'ativo',
    progresso: 33,
    marcos: [
      { titulo: 'Curso de Oratória', concluido: true, data: '2024-03-01' },
      { titulo: 'Realizar 3 sessões de shadowing', concluido: false, data: '2024-04-15' },
      { titulo: 'Receber feedback 360 positivo', concluido: false, data: '2024-06-15' }
    ]
  },
  {
    id: 102,
    colaboradorId: 2,
    colaborador: 'Bruno Costa (TI)',
    titulo: 'Aprofundamento em DevOps e AWS',
    descricao: 'Aprender e aplicar práticas de CI/CD utilizando ferramentas modernas.',
    dataInicio: '2024-02-01',
    dataTermino: '2024-05-01',
    status: 'concluido',
    progresso: 100,
    marcos: [
      { titulo: 'Certificação AWS Cloud Practitioner', concluido: true, data: '2024-03-01' },
      { titulo: 'Implementar pipeline CI/CD no projeto X', concluido: true, data: '2024-04-20' }
    ]
  },
  {
    id: 103,
    colaboradorId: 3,
    colaborador: 'Carla Dias (Financeiro)',
    titulo: 'Treinamento em Análise de Risco',
    descricao: 'Capacitação para identificar e mitigar riscos financeiros futuros.',
    dataInicio: '2024-03-10',
    dataTermino: '2024-12-30',
    status: 'ativo',
    progresso: 10,
    marcos: [
      { titulo: 'Concluir Módulo 1 (Introdução)', concluido: true, data: '2024-04-15' },
      { titulo: 'Concluir Módulo 2 (Ferramentas de Risco)', concluido: false, data: '2024-06-15' },
      { titulo: 'Apresentar relatório final', concluido: false, data: '2024-12-30' }
    ]
  },
  {
    id: 104,
    colaboradorId: 4,
    colaborador: 'Daniel Rocha (Vendas)',
    titulo: 'Técnicas Avançadas de Vendas',
    descricao: 'Desenvolvimento de habilidades de negociação e fechamento de vendas complexas.',
    dataInicio: '2024-02-20',
    dataTermino: '2024-08-20',
    status: 'ativo',
    progresso: 60,
    marcos: [
      { titulo: 'Curso de Negociação Avançada', concluido: true, data: '2024-04-01' },
      { titulo: 'Participar de 5 vendas complexas', concluido: true, data: '2024-06-15' },
      { titulo: 'Aumentar taxa de conversão em 20%', concluido: false, data: '2024-08-20' }
    ]
  },
  {
    id: 105,
    colaboradorId: 6,
    colaborador: 'Felipe Santos (TI)',
    titulo: 'Certificação Kubernetes (CKA)',
    descricao: 'Obter certificação CKA e implementar orquestração de containers na empresa.',
    dataInicio: '2024-03-01',
    dataTermino: '2024-09-01',
    status: 'ativo',
    progresso: 45,
    marcos: [
      { titulo: 'Completar curso preparatório', concluido: true, data: '2024-05-01' },
      { titulo: 'Realizar exame CKA', concluido: false, data: '2024-07-15' },
      { titulo: 'Implementar cluster Kubernetes em produção', concluido: false, data: '2024-09-01' }
    ]
  },
  {
    id: 106,
    colaboradorId: 7,
    colaborador: 'Gabriela Lima (RH)',
    titulo: 'Especialização em Recrutamento Tech',
    descricao: 'Desenvolver expertise em recrutamento de profissionais de tecnologia.',
    dataInicio: '2024-01-10',
    dataTermino: '2024-07-10',
    status: 'ativo',
    progresso: 70,
    marcos: [
      { titulo: 'Curso de Recrutamento Tech', concluido: true, data: '2024-03-15' },
      { titulo: 'Realizar 10 contratações tech', concluido: true, data: '2024-05-30' },
      { titulo: 'Reduzir tempo médio de contratação', concluido: false, data: '2024-07-10' }
    ]
  },
  {
    id: 107,
    colaboradorId: 9,
    colaborador: 'Isabela Ferreira (TI)',
    titulo: 'Product Management Avançado',
    descricao: 'Aprofundar conhecimentos em gestão de produtos digitais e métricas.',
    dataInicio: '2024-02-15',
    dataTermino: '2024-08-15',
    status: 'ativo',
    progresso: 55,
    marcos: [
      { titulo: 'Certificação CSPO', concluido: true, data: '2024-04-20' },
      { titulo: 'Implementar OKRs no produto', concluido: true, data: '2024-06-01' },
      { titulo: 'Aumentar engajamento em 30%', concluido: false, data: '2024-08-15' }
    ]
  },
  {
    id: 108,
    colaboradorId: 10,
    colaborador: 'João Pedro (TI)',
    titulo: 'Arquitetura de Microserviços',
    descricao: 'Aprender padrões de arquitetura de microserviços e implementar na prática.',
    dataInicio: '2024-03-05',
    dataTermino: '2024-12-05',
    status: 'ativo',
    progresso: 25,
    marcos: [
      { titulo: 'Curso de Microserviços', concluido: true, data: '2024-05-10' },
      { titulo: 'Refatorar módulo legado', concluido: false, data: '2024-09-01' },
      { titulo: 'Documentar arquitetura', concluido: false, data: '2024-12-05' }
    ]
  },
  {
    id: 109,
    colaboradorId: 13,
    colaborador: 'Mariana Oliveira (Marketing)',
    titulo: 'Growth Marketing',
    descricao: 'Desenvolver habilidades em growth hacking e marketing de performance.',
    dataInicio: '2024-01-20',
    dataTermino: '2024-07-20',
    status: 'concluido',
    progresso: 100,
    marcos: [
      { titulo: 'Curso de Growth Marketing', concluido: true, data: '2024-03-10' },
      { titulo: 'Implementar 3 experimentos de growth', concluido: true, data: '2024-05-15' },
      { titulo: 'Aumentar conversão em 25%', concluido: true, data: '2024-07-20' }
    ]
  },
  {
    id: 110,
    colaboradorId: 14,
    colaborador: 'Nicolas Barbosa (TI)',
    titulo: 'Machine Learning e IA',
    descricao: 'Introdução a Machine Learning e aplicação em projetos da empresa.',
    dataInicio: '2024-02-10',
    dataTermino: '2024-11-10',
    status: 'ativo',
    progresso: 35,
    marcos: [
      { titulo: 'Curso de Python para Data Science', concluido: true, data: '2024-04-15' },
      { titulo: 'Curso de Machine Learning', concluido: false, data: '2024-08-01' },
      { titulo: 'Desenvolver modelo preditivo', concluido: false, data: '2024-11-10' }
    ]
  },
  {
    id: 111,
    colaboradorId: 16,
    colaborador: 'Paulo Henrique (TI)',
    titulo: 'Desenvolvimento iOS Nativo',
    descricao: 'Aprender Swift e desenvolvimento nativo iOS para expandir capacidades mobile.',
    dataInicio: '2024-03-15',
    dataTermino: '2024-10-15',
    status: 'ativo',
    progresso: 40,
    marcos: [
      { titulo: 'Curso de Swift', concluido: true, data: '2024-05-20' },
      { titulo: 'Desenvolver app iOS de teste', concluido: false, data: '2024-08-15' },
      { titulo: 'Publicar app na App Store', concluido: false, data: '2024-10-15' }
    ]
  },
  {
    id: 112,
    colaboradorId: 19,
    colaborador: 'Sabrina Moreira (Marketing)',
    titulo: 'Liderança Estratégica',
    descricao: 'Desenvolvimento de habilidades de liderança e gestão estratégica.',
    dataInicio: '2024-01-05',
    dataTermino: '2024-12-05',
    status: 'ativo',
    progresso: 50,
    marcos: [
      { titulo: 'MBA em Gestão Estratégica - Módulo 1', concluido: true, data: '2024-04-30' },
      { titulo: 'MBA em Gestão Estratégica - Módulo 2', concluido: true, data: '2024-08-30' },
      { titulo: 'Apresentar TCC', concluido: false, data: '2024-12-05' }
    ]
  },
  {
    id: 113,
    colaboradorId: 20,
    colaborador: 'Thiago Araújo (TI)',
    titulo: 'Certificação SAFe Agilist',
    descricao: 'Obter certificação SAFe para implementar framework ágil em escala.',
    dataInicio: '2024-02-25',
    dataTermino: '2024-06-25',
    status: 'concluido',
    progresso: 100,
    marcos: [
      { titulo: 'Curso preparatório SAFe', concluido: true, data: '2024-04-10' },
      { titulo: 'Exame de certificação', concluido: true, data: '2024-05-15' },
      { titulo: 'Implementar SAFe na equipe', concluido: true, data: '2024-06-25' }
    ]
  },
  {
    id: 114,
    colaboradorId: 24,
    colaborador: 'Xavier Ribeiro (TI)',
    titulo: 'Domain-Driven Design',
    descricao: 'Aprofundar conhecimentos em DDD e aplicar em projetos corporativos.',
    dataInicio: '2024-03-20',
    dataTermino: '2024-11-20',
    status: 'ativo',
    progresso: 30,
    marcos: [
      { titulo: 'Ler livro "Domain-Driven Design"', concluido: true, data: '2024-05-30' },
      { titulo: 'Workshop de DDD', concluido: false, data: '2024-08-15' },
      { titulo: 'Refatorar módulo usando DDD', concluido: false, data: '2024-11-20' }
    ]
  },
  {
    id: 115,
    colaboradorId: 25,
    colaborador: 'Yasmin Torres (Financeiro)',
    titulo: 'Power BI Avançado',
    descricao: 'Dominar recursos avançados do Power BI para análises complexas.',
    dataInicio: '2024-02-05',
    dataTermino: '2024-07-05',
    status: 'ativo',
    progresso: 65,
    marcos: [
      { titulo: 'Curso de DAX Avançado', concluido: true, data: '2024-04-01' },
      { titulo: 'Criar 5 dashboards executivos', concluido: true, data: '2024-06-01' },
      { titulo: 'Certificação Microsoft PL-300', concluido: false, data: '2024-07-05' }
    ]
  },
  {
    id: 116,
    colaboradorId: 12,
    colaborador: 'Leonardo Dias (Vendas)',
    titulo: 'Gestão Comercial Estratégica',
    descricao: 'Desenvolver visão estratégica de gestão comercial e liderança de equipes.',
    dataInicio: '2024-01-15',
    dataTermino: '2024-12-15',
    status: 'ativo',
    progresso: 42,
    marcos: [
      { titulo: 'Curso de Gestão Comercial', concluido: true, data: '2024-04-20' },
      { titulo: 'Implementar novo processo de vendas', concluido: false, data: '2024-09-01' },
      { titulo: 'Aumentar receita em 30%', concluido: false, data: '2024-12-15' }
    ]
  },
  {
    id: 117,
    colaboradorId: 5,
    colaborador: 'Eduarda Martins (Marketing)',
    titulo: 'SEO e Marketing de Conteúdo',
    descricao: 'Especialização em SEO técnico e estratégias de marketing de conteúdo.',
    dataInicio: '2024-03-10',
    dataTermino: '2024-09-10',
    status: 'ativo',
    progresso: 58,
    marcos: [
      { titulo: 'Certificação Google Analytics', concluido: true, data: '2024-05-01' },
      { titulo: 'Aumentar tráfego orgânico em 50%', concluido: true, data: '2024-07-15' },
      { titulo: 'Certificação SEO Avançado', concluido: false, data: '2024-09-10' }
    ]
  },
  {
    id: 118,
    colaboradorId: 18,
    colaborador: 'Rafael Gomes (TI)',
    titulo: 'ITIL Foundation',
    descricao: 'Obter certificação ITIL para melhorar processos de suporte e atendimento.',
    dataInicio: '2024-02-28',
    dataTermino: '2024-06-28',
    status: 'concluido',
    progresso: 100,
    marcos: [
      { titulo: 'Curso ITIL Foundation', concluido: true, data: '2024-04-15' },
      { titulo: 'Exame de certificação', concluido: true, data: '2024-05-20' },
      { titulo: 'Implementar melhorias no suporte', concluido: true, data: '2024-06-28' }
    ]
  }
];

// --- 2. SELETORES DE ELEMENTOS ---
const $pdiList = document.getElementById('pdi-list');
const $noPdiMessage = document.getElementById('no-pdi-message');

// Modais
const $newPdiModal = document.getElementById('new-pdi-modal');
const $detailsModal = document.getElementById('pdi-details-modal');

// Botões
const $btnNewPdi = document.getElementById('open-new-pdi-modal');
const $btnCancelPdi = document.getElementById('cancel-pdi');
const $btnNextToMarcos = document.getElementById('next-to-marcos');
const $btnAddMarco = document.getElementById('add-marco-btn');

// Formulários e Containers
const $newPdiForm = document.getElementById('new-pdi-form');
const $marcosContainer = document.getElementById('marcos-etapas-container');

// Filtros
const $setorFilter = document.getElementById('setor-filter');
const $searchPdi = document.getElementById('search-pdi');
const $filterButtons = document.querySelectorAll('.btn-filter');

// --- 3. FUNÇÕES DE UTILIDADE E RENDERIZAÇÃO ---

/**
 * Encontra os dados completos do colaborador com base no ID do PDI.
 * @param {number} pdiId - ID do PDI.
 * @returns {Object} Dados completos do colaborador.
 */
function getColaboradorData(pdiId) {
  const pdi = pdis.find(p => p.id === pdiId);
  if (!pdi) return { setor: '', cargo: '', gestor: 'N/A', gestorInitials: 'N/A', avatarColor: 'color-A' };
  const colab = colaboradores.find(c => c.id === pdi.colaboradorId);
  return colab || { setor: '', cargo: '', gestor: 'N/A', gestorInitials: 'N/A', avatarColor: 'color-A' };
}

/**
 * Calcula a porcentagem de conclusão de um PDI.
 * @param {Array<Object>} marcos - Lista de marcos.
 * @returns {number} Porcentagem de progresso (0-100).
 */
function calculateProgress(marcos) {
  if (!marcos || marcos.length === 0) return 0;
  const concluidos = marcos.filter(m => m.concluido).length;
  return Math.round((concluidos / marcos.length) * 100);
}

/**
 * Atualiza os cards de métricas.
 */
function updateMetrics() {
  const totalPdis = pdis.length;
  const ativos = pdis.filter(p => p.status === 'ativo').length;
  const concluidos = totalPdis - ativos;
  const colaboradoresComPDI = new Set(pdis.map(p => p.colaboradorId)).size;
  const taxaConclusao = totalPdis === 0 ? 0 : Math.round((concluidos / totalPdis) * 100);

  document.getElementById('pdis-ativos-value').textContent = ativos;
  document.getElementById('pdis-concluidos-value').textContent = concluidos;
  document.getElementById('taxa-conclusao-value').textContent = `${taxaConclusao}%`;
  document.getElementById('taxa-conclusao-info').textContent = `${concluidos} de ${totalPdis} PDIs concluídos`;
  document.getElementById('colaboradores-pdi-value').textContent = colaboradoresComPDI;
}

/**
 * Cria o elemento HTML para um item da lista de PDI.
 * @param {Object} pdi - Objeto PDI.
 * @returns {string} HTML do item.
 */
function createPdiItem(pdi) {
  const colabData = getColaboradorData(pdi.colaboradorId);
  const progress = calculateProgress(pdi.marcos);
  const initials = pdi.colaborador.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  // Atualiza a propriedade progresso do objeto PDI para refletir o cálculo
  pdi.progresso = progress;

  const statusText = pdi.status === 'ativo' ? 'Ativo' : 'Concluído';
  const startDate = new Date(pdi.dataInicio).toLocaleDateString('pt-BR');
  const endDate = pdi.dataTermino ? new Date(pdi.dataTermino).toLocaleDateString('pt-BR') : 'N/A';

  return `
        <div class="pdi-item" data-id="${pdi.id}">
            <div class="pdi-avatar ${colabData.avatarColor}">${initials}</div>
            <div class="pdi-details">
                <div class="colab-name">${pdi.colaborador.split('(')[0].trim()}</div>
                <div class="colab-role">${colabData.cargo} • ${colabData.setor.toUpperCase()}</div>
                <div class="pdi-title">${pdi.titulo}</div>
                <div class="pdi-progress-bar">
                    <div class="pdi-progress-fill" style="width: ${progress}%;"></div>
                </div>
                <div class="pdi-dates">
                    <span>Progresso: <strong>${progress}%</strong></span>
                    <span>Término: <strong>${endDate}</strong></span>
                </div>
            </div>
            <div class="pdi-actions">
                <span class="pdi-status ${pdi.status}">${statusText}</span>
                <button class="btn btn-visualizar" data-id="${pdi.id}">
                    <i class="fas fa-eye"></i> Visualizar
                </button>
            </div>
        </div>
    `;
}

/**
 * Renderiza a lista de PDIs com base nos filtros.
 */
function renderPdis() {
  const setor = $setorFilter.value;
  const searchText = $searchPdi.value.toLowerCase();
  const status = document.querySelector('.btn-filter.active').dataset.status;

  let filteredPdis = pdis.filter(pdi => {
    const colab = getColaboradorData(pdi.colaboradorId);
    const matchesSetor = setor === 'all' || colab.setor === setor;
    const matchesStatus = status === 'all' || pdi.status === status;
    const matchesSearch = pdi.colaborador.toLowerCase().includes(searchText) ||
      pdi.titulo.toLowerCase().includes(searchText) ||
      pdi.descricao.toLowerCase().includes(searchText);

    return matchesSetor && matchesStatus && matchesSearch;
  });

  $pdiList.innerHTML = '';
  if (filteredPdis.length === 0) {
    $noPdiMessage.style.display = 'block';
  } else {
    $noPdiMessage.style.display = 'none';
    filteredPdis.forEach(pdi => {
      $pdiList.insertAdjacentHTML('beforeend', createPdiItem(pdi));
    });
    // Adicionar listener de visualização
    document.querySelectorAll('.btn-visualizar').forEach(btn => {
      btn.addEventListener('click', (e) => openDetailsModal(parseInt(e.currentTarget.dataset.id)));
    });
  }

  updateMetrics();
}


// --- 4. LÓGICA DE MODAIS E ABAS ---

/**
 * Lógica para trocar a aba ativa em um modal.
 * @param {HTMLElement} modal - O elemento modal (ex: $newPdiModal).
 * @param {string} tabId - O ID da aba a ser ativada (ex: 'info-basicas').
 */
function switchTab(modal, tabId) {
  const tabs = modal.querySelectorAll('.tab-button');
  const panels = modal.querySelectorAll('.tab-panel');

  tabs.forEach(tab => tab.classList.remove('active'));
  panels.forEach(panel => panel.classList.remove('active'));

  const activeTab = modal.querySelector(`[data-tab="${tabId}"]`);
  const activePanel = modal.querySelector(`#tab-${tabId}`);

  if (activeTab) activeTab.classList.add('active');
  if (activePanel) activePanel.classList.add('active');
}

/**
 * Inicializa os modais (abrir, fechar, troca de abas).
 */
function setupModals() {
  // Fechar modais ao clicar no X ou no overlay
  document.querySelectorAll('.close-button').forEach(btn => {
    btn.addEventListener('click', (e) => e.target.closest('.modal').classList.remove('show'));
  });
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      e.target.classList.remove('show');
    }
  });
  document.getElementById('detail-close-btn').addEventListener('click', () => $detailsModal.classList.remove('show'));


  // Lógica para o Modal de Novo PDI
  $btnNewPdi.addEventListener('click', openNewPdiModal);
  $btnCancelPdi.addEventListener('click', () => $newPdiModal.classList.remove('show'));

  // Troca de abas no modal de Criação
  $btnNextToMarcos.addEventListener('click', () => {
    if ($newPdiForm.checkValidity()) {
      switchTab($newPdiModal, 'marcos-etapas');
    } else {
      Swal.fire('Atenção!', 'Preencha todos os campos obrigatórios da primeira aba.', 'warning');
    }
  });

  document.querySelectorAll('.prev-tab-button').forEach(btn => {
    btn.addEventListener('click', (e) => switchTab($newPdiModal, e.target.dataset.tab));
  });

  // Troca de abas no modal de Detalhes
  document.querySelectorAll('.detail-tabs .tab-button').forEach(btn => {
    btn.addEventListener('click', (e) => switchTab($detailsModal, e.target.dataset.tab));
  });

  // Inicializa Select2
  $('#colaborador-select').select2({
    placeholder: "Selecione um colaborador",
    dropdownParent: $newPdiModal,
    data: colaboradores.map(c => ({ id: c.id, text: c.text }))
  });
}

/**
 * Abre o modal de Novo PDI, resetando o formulário.
 */
function openNewPdiModal() {
  $newPdiForm.reset();
  $marcosContainer.innerHTML = '';
  addMarcoInput(); // Adiciona o primeiro campo de marco
  switchTab($newPdiModal, 'info-basicas');
  $('#colaborador-select').val(null).trigger('change'); // Limpa Select2
  $newPdiModal.classList.add('show');
}

/**
 * Abre o modal de Detalhes do PDI.
 * @param {number} pdiId - ID do PDI a ser visualizado.
 */
function openDetailsModal(pdiId) {
  const pdi = pdis.find(p => p.id === pdiId);
  if (!pdi) return Swal.fire('Erro', 'PDI não encontrado.', 'error');

  const colabData = getColaboradorData(pdi.colaboradorId);
  const progress = calculateProgress(pdi.marcos);
  const initials = pdi.colaborador.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  const totalMarcos = pdi.marcos.length;
  const marcosConcluidos = pdi.marcos.filter(m => m.concluido).length;
  const marcosPendentes = totalMarcos - marcosConcluidos;
  const statusText = pdi.status === 'ativo' ? 'Em Andamento' : 'Concluído';
  const statusClass = pdi.status === 'ativo' ? 'ativo' : 'concluido';
  const startDate = new Date(pdi.dataInicio).toLocaleDateString('pt-BR');
  const endDate = pdi.dataTermino ? new Date(pdi.dataTermino).toLocaleDateString('pt-BR') : 'Não Definida';

  // 1. Preenche Header e Progresso
  document.getElementById('detail-avatar').textContent = initials;
  document.getElementById('detail-avatar').className = `detail-avatar ${colabData.avatarColor}`;
  document.getElementById('detail-name').textContent = pdi.colaborador.split('(')[0].trim();
  document.getElementById('detail-role').textContent = `${colabData.cargo} • ${colabData.setor.toUpperCase()}`;
  document.getElementById('detail-status').textContent = statusText;
  document.getElementById('detail-status').className = `detail-status ${statusClass}`;
  document.getElementById('detail-title').textContent = pdi.titulo;
  document.getElementById('detail-progress-fill').style.width = `${progress}%`;
  document.getElementById('detail-progress-percent').textContent = `${progress}%`;

  // 2. Aba Informações Básicas
  document.getElementById('detail-desc-obj').textContent = pdi.descricao;
  document.getElementById('detail-periodo-inicio').textContent = startDate;
  document.getElementById('detail-periodo-termino').textContent = endDate;
  document.getElementById('detail-gestor-initials').textContent = colabData.gestorInitials;
  document.getElementById('detail-gestor-name').textContent = colabData.gestor;
  document.getElementById('detail-total-marcos').textContent = totalMarcos;
  document.getElementById('detail-marcos-concluidos').textContent = marcosConcluidos;
  document.getElementById('detail-marcos-pendentes').textContent = marcosPendentes;

  // 3. Aba Marcos e Etapas
  const $marcosListDetail = document.getElementById('detail-marcos-list');
  $marcosListDetail.innerHTML = '';
  pdi.marcos.forEach(marco => {
    const isConcluido = marco.concluido;
    const iconClass = isConcluido ? 'fas fa-check-circle' : 'far fa-circle';
    const itemClass = isConcluido ? 'concluido' : '';
    const marcoDate = marco.data ? new Date(marco.data).toLocaleDateString('pt-BR') : 'N/A';

    const itemHtml = `
            <div class="detail-marco-item ${itemClass}">
                <i class="${iconClass} marco-icon"></i>
                <div class="marco-info">
                    <span class="marco-title">${marco.titulo}</span>
                    <span class="marco-due-date">Previsão: ${marcoDate}</span>
                </div>
            </div>
        `;
    $marcosListDetail.insertAdjacentHTML('beforeend', itemHtml);
  });

  // Garante que a primeira aba esteja ativa ao abrir
  switchTab($detailsModal, 'info-basicas-detail');
  $detailsModal.classList.add('show');
}


// --- 5. LÓGICA DO FORMULÁRIO ---

/**
 * Adiciona um novo campo de entrada para um marco no formulário.
 */
function addMarcoInput() {
  const marcoCount = $marcosContainer.children.length;
  const newMarcoHtml = `
        <div class="marco-item" data-marco-id="${marcoCount}">
            <input type="text" class="marco-title" placeholder="Título do Marco (Ex: Concluir curso X)" required>
            <input type="date" class="marco-due-date" title="Data de Previsão de Conclusão">
            <button type="button" class="btn btn-secondary btn-remove-marco" title="Remover Marco"><i class="fas fa-trash"></i></button>
        </div>
    `;
  $marcosContainer.insertAdjacentHTML('beforeend', newMarcoHtml);

  // Adiciona listener para o botão de remover recém-criado
  const $removeBtn = $marcosContainer.lastElementChild.querySelector('.btn-remove-marco');
  $removeBtn.addEventListener('click', (e) => e.currentTarget.closest('.marco-item').remove());
}

/**
 * Lida com o envio do formulário (Cadastro de PDI).
 */
function handlePdiSubmit(event) {
  event.preventDefault();

  // 1. Validar a segunda aba (Marcos)
  const $marcoItems = $marcosContainer.querySelectorAll('.marco-item');
  if ($marcoItems.length === 0) {
    Swal.fire('Atenção!', 'Adicione pelo menos um Marco de Entrega.', 'warning');
    return;
  }

  let isValidMarcos = true;
  const marcosData = [];
  $marcoItems.forEach(item => {
    const tituloInput = item.querySelector('.marco-title');
    const dataInput = item.querySelector('.marco-due-date');

    if (!tituloInput.value.trim()) {
      isValidMarcos = false;
    }

    marcosData.push({
      titulo: tituloInput.value.trim(),
      data: dataInput.value,
      concluido: false // Novo marco sempre começa como não concluído
    });
  });

  if (!isValidMarcos) {
    Swal.fire('Atenção!', 'Preencha o título de todos os Marcos de Entrega.', 'warning');
    return;
  }

  // 2. Coletar dados do PDI
  const colaboradorId = parseInt($('#colaborador-select').val());
  const colaboradorObj = colaboradores.find(c => c.id === colaboradorId);

  const newPdi = {
    id: pdis.length > 0 ? Math.max(...pdis.map(p => p.id)) + 1 : 101,
    colaboradorId: colaboradorId,
    colaborador: colaboradorObj.text,
    titulo: document.getElementById('titulo-pdi').value.trim(),
    descricao: document.getElementById('descricao-pdi').value.trim(),
    dataInicio: document.getElementById('data-inicio').value,
    dataTermino: document.getElementById('data-termino').value,
    status: 'ativo',
    progresso: 0,
    marcos: marcosData
  };

  // 3. Salvar e Atualizar
  pdis.push(newPdi);

  Swal.fire('Sucesso!', `PDI para ${newPdi.colaborador.split('(')[0].trim()} cadastrado!`, 'success');

  $newPdiModal.classList.remove('show');
  renderPdis();
}


// --- 6. INICIALIZAÇÃO E LISTENERS GERAIS ---

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializa lógica de modais
  setupModals();

  // 2. Inicializa a lista e métricas
  renderPdis();

  // 3. Listeners de Filtro
  $setorFilter.addEventListener('change', renderPdis);
  $searchPdi.addEventListener('input', renderPdis);

  $filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      $filterButtons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderPdis();
    });
  });

  // 4. Listener do Formulário
  $newPdiForm.addEventListener('submit', handlePdiSubmit);
  $btnAddMarco.addEventListener('click', addMarcoInput);
});

// Chamar a função para adicionar o primeiro campo de Marco (apenas para inicializar a lista de Marcos)
// É melhor chamá-la no openNewPdiModal para garantir que sempre haja um campo.
