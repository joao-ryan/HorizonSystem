/**
 * Alterna a visibilidade do menu suspenso de perfil.
 * @param {HTMLElement} botaoClicado O botão que foi clicado.
 */
function toggleProfileMenu(botaoClicado) {
  const dropdown = document.getElementById("profileDropdown");

  // Alterna a exibição
  if (dropdown.style.display === "block") {
    dropdown.style.display = "none";
    botaoClicado.classList.remove('open');
  } else {
    dropdown.style.display = "block";
    botaoClicado.classList.add('open');
  }
}

/**
 * Fecha o menu suspenso e navega para uma aba específica do perfil,
 * chamando a função 'abrirAba' que está em editar.js.
 * @param {string} idAba O ID da aba para a qual navegar.
 */
function fecharMenuENavegar(idAba) {
  const dropdown = document.getElementById("profileDropdown");
  const button = document.querySelector(".profile-button");

  // 1. Fecha o dropdown
  dropdown.style.display = "none";
  if (button) {
    button.classList.remove('open');
  }

  // 2. Navega para a aba (chama a função do editar.js)
  if (typeof abrirAba === 'function') {
    const botoes = document.querySelectorAll('nav button');
    botoes.forEach(botao => {
      if (botao.getAttribute('onclick').includes(`'${idAba}'`)) {
        abrirAba(idAba, botao);
      }
    });
  }

  // Opcional: Rolagem suave para o início do container de perfil
  const container = document.querySelector('.container-perfil');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Listener global para fechar o menu se clicar fora
document.addEventListener('click', function (event) {
  const profileMenu = document.querySelector('.profile-menu');
  const dropdown = document.getElementById("profileDropdown");
  const button = document.querySelector(".profile-button");

  // Se o menu estiver aberto e o clique não foi dentro dele
  if (profileMenu && dropdown && button && dropdown.style.display === "block" && !profileMenu.contains(event.target)) {
    dropdown.style.display = "none";
    button.classList.remove('open');
  }
});
function restaurar() {
  alert('🔄 Dados restaurados para os valores originais!')
  // Lógica real de restauração de dados aqui
  // Por exemplo, recarregar os dados do servidor ou resetar o formulário
  // location.reload(); // Exemplo simples: recarrega a página
}
function restaurar() {
  alert('🔄 Dados restaurados para os valores originais!')
  // Lógica real de restauração de dados aqui
  // Por exemplo, recarregar os dados do servidor ou resetar o formulário
  // location.reload(); // Exemplo simples: recarrega a página
}     
