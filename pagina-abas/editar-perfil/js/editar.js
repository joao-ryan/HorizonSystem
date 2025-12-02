/**
 * Alterna a visibilidade das abas de conteúdo e o estado ativo do botão de navegação.
 * @param {string} idAba O ID da seção de aba a ser exibida (ex: 'pessoal', 'seguranca').
 * @param {HTMLElement} botaoClicado O elemento do botão que foi clicado.
 */
function abrirAba(idAba, botaoClicado) {
  // 1. Esconder todas as abas
  const abas = document.querySelectorAll('.aba');
  abas.forEach(aba => {
    aba.style.display = 'none';
  });

  // 2. Remover a classe 'ativa' de todos os botões
  const botoes = document.querySelectorAll('nav button');
  botoes.forEach(botao => {
    botao.classList.remove('ativa');
  });

  // 3. Exibir a aba correta
  const abaAtiva = document.getElementById(idAba);
  if (abaAtiva) {
    abaAtiva.style.display = 'block';
  }

  // 4. Adicionar a classe 'ativa' ao botão clicado
  botaoClicado.classList.add('ativa');
}

/**
 * Exibe o modal de confirmação para salvar alterações.
 */
function abrirModal() {
  const modal = document.getElementById('modalConfirmacao');
  if (modal) {
    modal.style.display = 'flex';
  }
}

/**
 * Esconde o modal de confirmação.
 */
function fecharModal() {
  const modal = document.getElementById('modalConfirmacao');
  if (modal) {
    modal.style.display = 'none';
  }
}

/**
 * Simula a ação de salvar os dados.
 */
function salvar() {
  fecharModal();

  // Captura os valores dos inputs
  const nome = document.getElementById('nome').value;
  const cargo = document.getElementById('cargo').value;
  const photoPreview = document.getElementById('photoPreview');

  // Salva no localStorage
  localStorage.setItem('horizon_userName', nome);
  localStorage.setItem('horizon_userRole', cargo);
  if (photoPreview) {
    localStorage.setItem('horizon_userPhoto', photoPreview.src);
  }

  // Dispara evento para atualizar a navbar imediatamente
  window.dispatchEvent(new Event('horizonProfileUpdated'));

  alert('✅ Alterações salvas com sucesso no sistema Horizon!');
}

/**
 * Simula a ação de restaurar os dados originais.
 */
function restaurarOriginal() {
  const confirmacao = confirm('Tem certeza que deseja restaurar todos os dados para o estado original?');
  if (confirmacao) {
    alert('↩️ Dados restaurados para a última versão salva.');
    // Lógica real de reset de campos aqui
  }
}

// =======================================================
// NOVO BLOCO: LÓGICA DE PRÉ-VISUALIZAÇÃO DA FOTO DE PERFIL
// =======================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicialização: Garante que a primeira aba esteja ativa ao carregar
  const botaoPessoal = document.querySelector('nav button.ativa');
  if (botaoPessoal) {
    const idAbaInicial = botaoPessoal.getAttribute('onclick').match(/'([^']*)'/)[1];
    abrirAba(idAbaInicial, botaoPessoal);
  }

  // 2. Listener para a pré-visualização da foto
  const photoInput = document.getElementById('photoInput');
  const photoPreview = document.getElementById('photoPreview');
  const caminhoPadrao = '/img/proxy-image'; // Caminho padrão definido no HTML

  if (photoInput && photoPreview) {
    photoInput.addEventListener('change', function (event) {
      const file = event.target.files[0];

      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          // Atualiza a fonte com a imagem selecionada
          photoPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        // Caso o usuário abra a caixa de seleção e clique em Cancelar,
        // a foto volta para o caminho padrão.
        photoPreview.src = caminhoPadrao;
      }
    });
  }

  // 3. Carregar dados salvos do localStorage (se existirem)
  const savedName = localStorage.getItem('horizon_userName');
  const savedRole = localStorage.getItem('horizon_userRole');
  const savedPhoto = localStorage.getItem('horizon_userPhoto');

  if (savedName) {
    const nomeInput = document.getElementById('nome');
    if (nomeInput) nomeInput.value = savedName;
  }
  if (savedRole) {
    const cargoInput = document.getElementById('cargo');
    if (cargoInput) cargoInput.value = savedRole;
  }
  if (savedPhoto && photoPreview) {
    photoPreview.src = savedPhoto;
  }
});
