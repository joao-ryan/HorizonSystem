// --- 1. DADOS SIMULADOS E VARIÁVEIS DE ESTADO ---

// Dados simulados para setores
const setores = [
  { id: 'all', nome: 'Todos' },
  { id: 'rh', nome: 'Recursos Humanos' },
  { id: 'ti', nome: 'Tecnologia da Informação' },
  { id: 'marketing', nome: 'Marketing' },
  { id: 'financeiro', nome: 'Financeiro' },
];

// Lista de comunicados
let comunicados = [
  {
    id: 1,
    titulo: 'Nova Política de Férias',
    conteudo: 'Informamos que a nova política de agendamento de férias entra em vigor em 01/12/2025. Consulte o manual no Drive.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-10',
    visualizacoes: 58,
    status: 'ativo'
  },
  {
    id: 2,
    titulo: 'Atualização do Sistema ERP',
    conteudo: 'Haverá uma manutenção programada no sistema ERP na próxima sexta-feira, das 22h às 00h. Por favor, salvem seus trabalhos.',
    setores: ['ti', 'financeiro'],
    dataPublicacao: '2025-11-12',
    visualizacoes: 12,
    status: 'ativo'
  },
  {
    id: 3,
    titulo: 'Resultados do Q3',
    conteudo: 'Agradecemos a todos pelo esforço! Os resultados do terceiro trimestre superaram as expectativas.',
    setores: ['marketing'],
    dataPublicacao: '2025-10-01',
    visualizacoes: 35,
    status: 'arquivado'
  },
  {
    id: 4,
    titulo: 'Treinamento Obrigatório de Segurança da Informação',
    conteudo: 'Todos os colaboradores devem completar o treinamento de Segurança da Informação até 15/12/2025. O curso está disponível na plataforma de e-learning.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-20',
    visualizacoes: 142,
    status: 'ativo'
  },
  {
    id: 5,
    titulo: 'Horário de Fim de Ano',
    conteudo: 'Informamos que nos dias 24 e 31 de dezembro o expediente será até às 14h. Nos dias 25/12 e 01/01 não haverá expediente.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-25',
    visualizacoes: 89,
    status: 'ativo'
  },
  {
    id: 6,
    titulo: 'Novo Plano de Saúde Disponível',
    conteudo: 'A partir de janeiro/2026, teremos um novo plano de saúde com cobertura ampliada. Adesões abertas até 10/12/2025.',
    setores: ['rh'],
    dataPublicacao: '2025-11-18',
    visualizacoes: 76,
    status: 'ativo'
  },
  {
    id: 7,
    titulo: 'Campanha de Vendas Black Friday - Resultados',
    conteudo: 'Parabéns equipe! Batemos a meta de vendas da Black Friday com 135% de performance. Bônus será pago em dezembro.',
    setores: ['marketing'],
    dataPublicacao: '2025-11-28',
    visualizacoes: 45,
    status: 'ativo'
  },
  {
    id: 8,
    titulo: 'Atualização de Políticas de Home Office',
    conteudo: 'A partir de janeiro/2026, o modelo híbrido será de 3 dias presenciais e 2 dias remotos. Detalhes serão enviados por email.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-15',
    visualizacoes: 103,
    status: 'ativo'
  },
  {
    id: 9,
    titulo: 'Manutenção do Sistema de Ponto Eletrônico',
    conteudo: 'O sistema de ponto eletrônico ficará indisponível no dia 05/12 das 8h às 10h para manutenção preventiva.',
    setores: ['rh', 'ti'],
    dataPublicacao: '2025-11-22',
    visualizacoes: 67,
    status: 'ativo'
  },
  {
    id: 10,
    titulo: 'Pesquisa de Clima Organizacional 2025',
    conteudo: 'Participe da nossa pesquisa anual de clima! Sua opinião é fundamental para melhorarmos continuamente. Link enviado por email.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-05',
    visualizacoes: 124,
    status: 'ativo'
  },
  {
    id: 11,
    titulo: 'Confraternização de Fim de Ano',
    conteudo: 'Nossa confraternização será no dia 20/12 às 19h no Espaço Eventos Premium. Confirme sua presença até 10/12.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-27',
    visualizacoes: 156,
    status: 'ativo'
  },
  {
    id: 12,
    titulo: 'Novo Sistema de Gestão de Projetos',
    conteudo: 'Implementamos o Jira para gestão de projetos. Treinamentos serão realizados na primeira semana de dezembro.',
    setores: ['ti', 'marketing'],
    dataPublicacao: '2025-11-08',
    visualizacoes: 52,
    status: 'ativo'
  },
  {
    id: 13,
    titulo: 'Fechamento Contábil de Outubro',
    conteudo: 'O fechamento contábil de outubro foi concluído com sucesso. Relatórios disponíveis no sistema.',
    setores: ['financeiro'],
    dataPublicacao: '2025-10-15',
    visualizacoes: 28,
    status: 'arquivado'
  },
  {
    id: 14,
    titulo: 'Programa de Indicação de Talentos',
    conteudo: 'Indique profissionais qualificados e ganhe bônus de até R$ 2.000 por contratação efetivada. Consulte o regulamento no RH.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-01',
    visualizacoes: 91,
    status: 'ativo'
  },
  {
    id: 15,
    titulo: 'Atualização de Benefícios - Vale Alimentação',
    conteudo: 'A partir de dezembro, o valor do vale alimentação será reajustado em 8%. Novo valor: R$ 540,00.',
    setores: ['rh', 'ti', 'marketing', 'financeiro'],
    dataPublicacao: '2025-11-23',
    visualizacoes: 134,
    status: 'ativo'
  }
];

// Estado de filtro atual
let filtroStatus = 'ativo'; // ativo | arquivado

// --- 2. SELETORES DE ELEMENTOS ---
const $listaComunicados = document.getElementById('listaComunicados');
const $modal = document.getElementById('modalNovoComunicado');
const $formComunicado = document.getElementById('form-novo-comunicado'); // Este pode não existir, mas vamos manter
const $selectSetores = document.getElementById('setorComunicado');
const $searchInput = document.getElementById('buscarInput');
const $abas = document.querySelectorAll('.aba');
const $btnNovoComunicado = document.getElementById('btnNovoComunicado');
const $btnFecharModal = document.querySelector('.modal .close'); // Se houver um X no HTML

// --- 3. FUNÇÕES DE UTILIDADE ---

/**
 * Formata a data para o padrão brasileiro.
 * @param {string} dateString - Data no formato YYYY-MM-DD.
 * @returns {string} Data no formato DD/MM/YYYY.
 */
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('pt-BR');
}

/**
 * Mapeia IDs de setor para nomes legíveis.
 * @param {Array<string>} ids - Array de IDs de setor.
 * @returns {string} String formatada dos nomes dos setores.
 */
function formatSetores(ids) {
  if (!ids || ids.includes('all') || ids.length === 0) return 'Todos os Setores';
  return ids.map(id => setores.find(s => s.id === id)?.nome || id).join(', ');
}

// --- 4. RENDERIZAÇÃO E CRIAÇÃO DE ELEMENTOS ---

/**
 * Cria o HTML de um card de comunicado.
 * @param {Object} comunicado - Objeto do comunicado.
 * @returns {string} HTML do card.
 */
function createComunicadoCard(comunicado) {
  const isAtivo = comunicado.status === 'ativo';
  const visualizacoesTexto = `${comunicado.visualizacoes} visualizações`;
  const setoresFormatados = formatSetores(comunicado.setores);

  return `
        <div class="card-comunicado" data-id="${comunicado.id}" data-status="${comunicado.status}">
            <h3>${comunicado.titulo}</h3>
            <p>Destinatários: ${setoresFormatados}</p>
            <div class="acoes-card">
                <button class="btn-visualizar" onclick="openDetailsModal(${comunicado.id})">
                    <i class="fas fa-eye"></i> Visualizar
                </button>
                <button class="btn-excluir" onclick="deleteComunicado(${comunicado.id})">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </div>
            <span class="visualizacoes">${visualizacoesTexto} • Publicado em ${formatDate(comunicado.dataPublicacao)}</span>
        </div>
    `;
}

/**
 * Renderiza a lista de comunicados aplicando os filtros atuais.
 */
function renderComunicados() {
  if (!$listaComunicados) {
    console.error('Elemento lista de comunicados não encontrado!');
    return;
  }

  const termoBusca = $searchInput ? $searchInput.value.toLowerCase() : '';

  const comunicadosFiltrados = comunicados.filter(c => {
    // Filtro de status (todos, ativo, arquivado)
    let matchesStatus = true;
    if (filtroStatus === 'ativo') {
      matchesStatus = c.status === 'ativo';
    } else if (filtroStatus === 'arquivado') {
      matchesStatus = c.status === 'arquivado';
    }
    // Se filtroStatus === 'all', mostra todos

    const matchesSearch = c.titulo.toLowerCase().includes(termoBusca) ||
      c.conteudo.toLowerCase().includes(termoBusca) ||
      c.setores.some(s => s.toLowerCase().includes(termoBusca));

    return matchesStatus && matchesSearch;
  });

  $listaComunicados.innerHTML = '';

  if (comunicadosFiltrados.length === 0) {
    $listaComunicados.innerHTML = '<p style="text-align: center; color: var(--texto-secundario); padding: 20px;">Nenhum comunicado encontrado com os filtros atuais.</p>';
    return;
  }

  comunicadosFiltrados.forEach(c => {
    $listaComunicados.insertAdjacentHTML('beforeend', createComunicadoCard(c));
  });
}

/**
 * Preenche o select de setores no modal.
 */
function fillSetoresSelect() {
  if (!$selectSetores) return; // Se o select não existir, não faz nada

  const optionsHtml = setores
    .filter(s => s.id !== 'all') // Remove 'Todos' do select de criação
    .map(setor => `<option value="${setor.id}">${setor.nome}</option>`)
    .join('');
  $selectSetores.innerHTML = optionsHtml;
}

// --- 5. LÓGICA DO MODAL DE CRIAÇÃO ---

/**
 * Abre o modal para criar um novo comunicado.
 */
function openCreateModal() {
  if (!$modal) return;

  // Reseta os campos
  const tituloInput = document.getElementById('tituloComunicado');
  const conteudoDiv = document.getElementById('conteudoComunicado');
  const setorSelect = document.getElementById('setorComunicado');

  if (tituloInput) tituloInput.value = '';
  if (conteudoDiv) conteudoDiv.textContent = '';
  if (setorSelect) setorSelect.selectedIndex = -1;

  $modal.style.display = 'flex';
}

/**
 * Fecha o modal.
 */
function closeModal() {
  $modal.style.display = 'none';
}

/**
 * Lida com o envio do formulário (Criação de Comunicado).
 */
function handleComunicadoSubmit(event) {
  event.preventDefault();

  const tituloInput = document.getElementById('tituloComunicado');
  const conteudoDiv = document.getElementById('conteudoComunicado');
  const setorSelect = document.getElementById('setorComunicado');

  if (!tituloInput || !conteudoDiv || !setorSelect) {
    console.error('Elementos do formulário não encontrados');
    return;
  }

  const titulo = tituloInput.value.trim();
  const conteudo = conteudoDiv.textContent.trim();
  const setoresAlvo = Array.from(setorSelect.selectedOptions).map(option => option.value);

  if (!titulo || !conteudo || setoresAlvo.length === 0) {
    alert('Preencha o título, o conteúdo e selecione pelo menos um setor.');
    return;
  }

  const novoComunicado = {
    id: comunicados.length > 0 ? Math.max(...comunicados.map(c => c.id)) + 1 : 1,
    titulo,
    conteudo,
    setores: setoresAlvo,
    dataPublicacao: new Date().toISOString().split('T')[0],
    visualizacoes: 0,
    status: 'ativo'
  };

  comunicados.unshift(novoComunicado); // Adiciona ao início da lista

  alert('Novo comunicado publicado com sucesso.');
  closeModal();
  renderComunicados();
}

/**
 * Função simulada para abrir o modal de detalhes (se o HTML existir).
 * @param {number} id - ID do comunicado.
 */
function openDetailsModal(id) {
  const comunicado = comunicados.find(c => c.id === id);
  if (!comunicado) {
    Swal.fire('Erro', 'Comunicado não encontrado.', 'error');
    return;
  }

  // Aumenta a visualização para simular o acesso
  comunicado.visualizacoes++;

  Swal.fire({
    title: comunicado.titulo,
    html: `
            <p style="text-align: left; color: var(--texto-secundario); margin-bottom: 10px;">
                Publicado em: <strong>${formatDate(comunicado.dataPublicacao)}</strong>
            </p>
            <p style="text-align: left; margin-bottom: 15px;">
                Destinatários: <strong>${formatSetores(comunicado.setores)}</strong>
            </p>
            <div style="border: 1px solid var(--cinza-borda); padding: 15px; border-radius: 8px; text-align: left;">
                ${comunicado.conteudo.replace(/\n/g, '<br>')}
            </div>
            <p style="text-align: right; margin-top: 10px; font-size: 0.85rem; color: var(--texto-secundario);">
                Visualizações: ${comunicado.visualizacoes}
            </p>
        `,
    icon: 'info',
    confirmButtonText: 'Fechar',
    customClass: {
      title: 'swal-title-custom'
    }
  });

  renderComunicados(); // Para atualizar a contagem de visualizações na lista
}

/**
 * Lida com a exclusão de um comunicado.
 * @param {number} id - ID do comunicado.
 */
function deleteComunicado(id) {
  Swal.fire({
    title: 'Tem certeza?',
    text: "Você não poderá reverter esta ação!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: 'var(--vermelho)',
    cancelButtonColor: 'var(--texto-secundario)',
    confirmButtonText: 'Sim, excluir!',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      comunicados = comunicados.filter(c => c.id !== id);
      Swal.fire('Excluído!', 'O comunicado foi removido.', 'success');
      renderComunicados();
    }
  });
}

// --- 6. LÓGICA DO EDITOR DE TEXTO SIMULADO (Sem bibliotecas externas) ---

/**
 * Aplica formatação de texto (negrito, itálico) ao editor.
 * @param {string} command - O comando de formatação (ex: 'bold').
 */
function applyFormat(command) {
  const $editor = document.getElementById('editor-conteudo');
  if (!$editor) return;

  // Usa execCommand para formatação simples (funciona na maioria dos browsers)
  document.execCommand(command, false, null);
  $editor.focus();
}


// --- 7. INICIALIZAÇÃO E LISTENERS GERAIS ---

document.addEventListener('DOMContentLoaded', () => {
  // Preenche o select de setores
  fillSetoresSelect();

  // 2. Renderiza a lista inicial
  renderComunicados();

  // 3. Listeners de Ação Principal
  if ($btnNovoComunicado) {
    $btnNovoComunicado.addEventListener('click', openCreateModal);
  }

  // Verifica se o formulário existe antes de adicionar listener
  const formElement = document.getElementById('form-novo-comunicado');
  if (formElement) {
    formElement.addEventListener('submit', handleComunicadoSubmit);
  }

  // Fecha modal ao clicar fora ou no botão de cancelar/fechar
  const btnCancelar = document.getElementById('btnCancelar');
  if (btnCancelar) {
    btnCancelar.addEventListener('click', closeModal);
  }

  if ($modal) {
    $modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal')) {
        closeModal();
      }
    });
  }

  // 4. Listeners de Filtro e Busca
  if ($searchInput) {
    $searchInput.addEventListener('input', renderComunicados);
  }

  $abas.forEach(aba => {
    aba.addEventListener('click', (e) => {
      $abas.forEach(a => a.classList.remove('ativa'));
      e.target.classList.add('ativa');

      // Atualiza filtro baseado no data-filtro
      const filtro = e.target.dataset.filtro;
      if (filtro === 'todos') {
        filtroStatus = 'all';
      } else if (filtro === 'nao-lidos') {
        filtroStatus = 'ativo';
      } else if (filtro === 'lidos') {
        filtroStatus = 'arquivado';
      }

      renderComunicados();
    });
  });

  // 5. Listener da Toolbar de Formatação (se existir)
  const toolbarButtons = document.querySelectorAll('.toolbar-formatacao button');
  toolbarButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); // Impede o submit do form
      const command = e.currentTarget.dataset.cmd;
      if (command) {
        applyFormat(command);
      }
    });
  });
});
