// Dados simulados de usuários
let users = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@horizon.com", cargo: "Desenvolvedor Frontend", habilidades: ["JavaScript", "React", "Node.js"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=1" },
  { id: 2, nome: "Bruno Costa", email: "bruno.costa@horizon.com", cargo: "Designer UX/UI", habilidades: ["Figma", "UX/UI", "Photoshop"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=2" },
  { id: 3, nome: "Carla Pires", email: "carla.pires@horizon.com", cargo: "Gerente de Projetos", habilidades: ["Liderança", "Scrum", "Agile"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=3" },
  { id: 4, nome: "Daniel Rocha", email: "daniel.rocha@horizon.com", cargo: "Desenvolvedor Backend", habilidades: ["Python", "Django", "PostgreSQL"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=4" },
  { id: 5, nome: "Eduarda Martins", email: "eduarda.martins@horizon.com", cargo: "Analista de Marketing", habilidades: ["SEO", "Google Ads", "Analytics"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=5" },
  { id: 6, nome: "Felipe Santos", email: "felipe.santos@horizon.com", cargo: "DevOps Engineer", habilidades: ["AWS", "Docker", "Kubernetes"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=6" },
  { id: 7, nome: "Gabriela Lima", email: "gabriela.lima@horizon.com", cargo: "Analista de RH", habilidades: ["Recrutamento", "Treinamento", "Gestão de Pessoas"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=7" },
  { id: 8, nome: "Henrique Alves", email: "henrique.alves@horizon.com", cargo: "Analista Financeiro", habilidades: ["Excel", "Power BI", "Contabilidade"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=8" },
  { id: 9, nome: "Isabela Ferreira", email: "isabela.ferreira@horizon.com", cargo: "Product Owner", habilidades: ["Product Management", "Roadmap", "Stakeholders"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=9" },
  { id: 10, nome: "João Pedro", email: "joao.pedro@horizon.com", cargo: "Desenvolvedor Full Stack", habilidades: ["Vue.js", "Laravel", "MySQL"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=10" },
  { id: 11, nome: "Kamila Souza", email: "kamila.souza@horizon.com", cargo: "QA Tester", habilidades: ["Selenium", "Testes Automatizados", "Cypress"], status: "Inativo", foto: "https://i.pravatar.cc/100?img=11" },
  { id: 12, nome: "Leonardo Dias", email: "leonardo.dias@horizon.com", cargo: "Gerente Comercial", habilidades: ["Vendas", "Negociação", "CRM"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=12" },
  { id: 13, nome: "Mariana Oliveira", email: "mariana.oliveira@horizon.com", cargo: "Social Media", habilidades: ["Instagram", "TikTok", "Canva"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=13" },
  { id: 14, nome: "Nicolas Barbosa", email: "nicolas.barbosa@horizon.com", cargo: "Analista de Dados", habilidades: ["Python", "SQL", "Tableau"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=14" },
  { id: 15, nome: "Olivia Cardoso", email: "olivia.cardoso@horizon.com", cargo: "Coordenadora de RH", habilidades: ["Gestão de Pessoas", "Clima Organizacional", "Benefícios"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=15" },
  { id: 16, nome: "Paulo Henrique", email: "paulo.henrique@horizon.com", cargo: "Desenvolvedor Mobile", habilidades: ["React Native", "Flutter", "Firebase"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=16" },
  { id: 17, nome: "Queila Rodrigues", email: "queila.rodrigues@horizon.com", cargo: "Designer Gráfico", habilidades: ["Illustrator", "InDesign", "Branding"], status: "Inativo", foto: "https://i.pravatar.cc/100?img=17" },
  { id: 18, nome: "Rafael Gomes", email: "rafael.gomes@horizon.com", cargo: "Analista de Suporte", habilidades: ["Help Desk", "Troubleshooting", "Zendesk"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=18" },
  { id: 19, nome: "Sabrina Moreira", email: "sabrina.moreira@horizon.com", cargo: "Gerente de Marketing", habilidades: ["Estratégia", "Branding", "Marketing Digital"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=19" },
  { id: 20, nome: "Thiago Araújo", email: "thiago.araujo@horizon.com", cargo: "Scrum Master", habilidades: ["Scrum", "Kanban", "Facilitação"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=20" },
  { id: 21, nome: "Ursula Mendes", email: "ursula.mendes@horizon.com", cargo: "Analista Contábil", habilidades: ["Contabilidade", "Fiscal", "Auditoria"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=21" },
  { id: 22, nome: "Vitor Nascimento", email: "vitor.nascimento@horizon.com", cargo: "Vendedor", habilidades: ["Prospecção", "Fechamento", "Relacionamento"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=22" },
  { id: 23, nome: "Wanda Pereira", email: "wanda.pereira@horizon.com", cargo: "Assistente Administrativo", habilidades: ["Office", "Organização", "Atendimento"], status: "Inativo", foto: "https://i.pravatar.cc/100?img=23" },
  { id: 24, nome: "Xavier Ribeiro", email: "xavier.ribeiro@horizon.com", cargo: "Arquiteto de Software", habilidades: ["Microservices", "Clean Architecture", "Design Patterns"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=24" },
  { id: 25, nome: "Yasmin Torres", email: "yasmin.torres@horizon.com", cargo: "Analista de BI", habilidades: ["Power BI", "DAX", "ETL"], status: "Ativo", foto: "https://i.pravatar.cc/100?img=25" }
];

const $modal = document.getElementById('modal-cadastro');
const $btnNovoUsuario = document.getElementById('btn-novo-usuario');
const $btnCloseModal = document.getElementById('close-modal');
const $formCadastro = document.getElementById('form-cadastro');
const $listaUsuarios = document.getElementById('listaUsuarios');
const $emptyState = document.getElementById('empty-state');
const $fotoPerfilInput = document.getElementById('foto-perfil');
const $previewFoto = document.getElementById('preview-foto');
const $userTemplate = document.getElementById('user-list-item-template');

// --- Funções de Renderização e Métricas ---

/**
 * Atualiza o painel de métricas (cards).
 */
function updateMetrics() {
  const ativos = users.filter(u => u.status === 'Ativo').length;
  const inativos = users.length - ativos;

  document.getElementById('ativosTotal').textContent = ativos;
  document.getElementById('inativosTotal').textContent = inativos;
  document.getElementById('totalReg').textContent = users.length;

  // Mostra/oculta o estado vazio
  if (users.length === 0) {
    $emptyState.classList.remove('hidden');
    $listaUsuarios.classList.add('hidden');
  } else {
    $emptyState.classList.add('hidden');
    $listaUsuarios.classList.remove('hidden');
  }
}

/**
 * Cria o elemento HTML de um usuário baseado no template.
 * @param {Object} user - Objeto do usuário.
 */
function createUserItem(user) {
  const clone = $userTemplate.content.cloneNode(true);
  const $item = clone.querySelector('.user-item');

  // Informações Principais
  $item.querySelector('.user-photo').src = user.foto || 'https://via.placeholder.com/50';
  $item.querySelector('.user-photo').alt = `Foto de ${user.nome}`;
  $item.querySelector('.user-name').textContent = user.nome;
  $item.querySelector('.user-email').textContent = user.email;
  $item.querySelector('.user-cargo').textContent = user.cargo;

  // Habilidades
  const $skillsContainer = $item.querySelector('.user-skills');
  user.habilidades.forEach(skill => {
    const $tag = document.createElement('span');
    $tag.classList.add('skill-tag');
    $tag.textContent = skill.trim();
    $skillsContainer.appendChild($tag);
  });

  // Status
  const $statusBadge = $item.querySelector('.user-status-badge');
  $statusBadge.textContent = user.status;
  $statusBadge.classList.add(`status-${user.status}`);

  // Ações (Botões Edit/Delete - adiciona listeners de click aqui se necessário)
  $item.querySelector('.btn-action.edit').dataset.userId = user.id;
  $item.querySelector('.btn-action.delete').dataset.userId = user.id;

  return clone;
}

/**
 * Renderiza a lista completa de usuários.
 * @param {Array<Object>} list - Lista de usuários a ser renderizada (pode ser filtrada).
 */
function renderUsers(list = users) {
  $listaUsuarios.innerHTML = '';

  if (list.length === 0) {
    $emptyState.classList.remove('hidden');
    $listaUsuarios.classList.add('hidden');
    return;
  }

  list.forEach(user => {
    $listaUsuarios.appendChild(createUserItem(user));
  });

  $emptyState.classList.add('hidden');
  $listaUsuarios.classList.remove('hidden');
}


// --- Funções de Eventos ---

/**
 * Abre o modal de cadastro.
 */
function openModal() {
  $modal.classList.remove('hidden');
  // Reinicia o formulário e a prévia da foto
  $formCadastro.reset();
  $previewFoto.src = 'https://via.placeholder.com/100?text=Foto';
}

/**
 * Fecha o modal de cadastro.
 */
function closeModal() {
  $modal.classList.add('hidden');
}

/**
 * Trata o cadastro de um novo usuário.
 */
function handleCadastro(event) {
  event.preventDefault();

  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const skillsArray = document.getElementById('habilidades').value.split(',').map(s => s.trim()).filter(s => s.length > 0);
  const userPhoto = $previewFoto.src.includes('placeholder') ? '' : $previewFoto.src; // Usa URL da prévia

  const novoUsuario = {
    id: newId,
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    cargo: document.getElementById('cargo').value,
    habilidades: skillsArray,
    status: document.getElementById('status').value,
    foto: userPhoto,
  };

  users.push(novoUsuario);

  renderUsers();
  updateMetrics();
  closeModal();
  alert(`Usuário ${novoUsuario.nome} cadastrado com sucesso!`);
}

/**
 * Trata a prévia da foto de perfil.
 */
function handlePhotoPreview(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      $previewFoto.src = e.target.result;
    }
    reader.readAsDataURL(file);
  }
}


// --- Inicialização e Listeners ---

document.addEventListener('DOMContentLoaded', () => {
  updateMetrics();
  renderUsers();
});

$btnNovoUsuario.addEventListener('click', openModal);
$btnCloseModal.addEventListener('click', closeModal);
$formCadastro.addEventListener('submit', handleCadastro);
$fotoPerfilInput.addEventListener('change', handlePhotoPreview);

// Fechar modal clicando fora
window.addEventListener('click', (event) => {
  if (event.target === $modal) {
    closeModal();
  }
});
