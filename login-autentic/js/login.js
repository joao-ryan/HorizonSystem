document.addEventListener('DOMContentLoaded', () => {
  // 1. Seleciona elementos importantes
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const loginButton = document.querySelector('.botao-login');
  const successMessage = document.getElementById('successMessage');
  const passwordToggle = document.getElementById('passwordToggle');
  const passwordIcon = document.querySelector('.icone-alternar');

  // URL para onde o usuário será redirecionado após o "login"
  const REDIRECT_URL = '/Horizon-frontend/pagina-abas/comunicados/index.html';
  // Você pode precisar ajustar esse caminho com base na estrutura real do seu projeto.

  // 2. Função de Redirecionamento Simulado
  const simulateLoginAndRedirect = (event) => {
    // Previne o comportamento padrão de submissão do formulário
    event.preventDefault();

    // Limpa erros anteriores
    emailError.textContent = '';
    passwordError.textContent = '';

    // Simulação de Validação (Apenas para garantir que os campos não estejam vazios)
    let isValid = true;

    if (emailInput.value.trim() === '') {
      emailError.textContent = 'Por favor, insira seu e-mail.';
      isValid = false;
    }

    if (passwordInput.value === '') {
      passwordError.textContent = 'Por favor, insira sua senha.';
      isValid = false;
    }

    if (!isValid) {
      // Se a validação falhar, para a função.
      return;
    }

    // 3. Simulação de Processamento do Servidor

    // Desativa o botão e exibe o estado de carregamento
    loginButton.disabled = true;
    loginButton.classList.add('carregando');
    loginButton.querySelector('.texto-botao').textContent = 'Acessando...';

    // Oculta o formulário e exibe a mensagem de sucesso (preparando para o redirect)
    loginForm.style.opacity = '0';
    successMessage.style.display = 'flex';

    // Simula o tempo de processamento (3 segundos)
    setTimeout(() => {
      // 4. Redirecionamento Final
      window.location.href = REDIRECT_URL;
    }, 3000); // 3000 milissegundos = 3 segundos
  };

  // 5. Função para Alternar a Visibilidade da Senha
  const togglePasswordVisibility = () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;

    // Alterna o ícone (Exemplo usando FontAwesome ou Bootstrap Icons)
    if (type === 'password') {
      passwordIcon.className = 'icone-alternar bi bi-eye-slash'; // Ícone de olho fechado
    } else {
      passwordIcon.className = 'icone-alternar bi bi-eye'; // Ícone de olho aberto
    }
  };

  // Inicializa o ícone da senha
  if (passwordIcon) {
    passwordIcon.className = 'icone-alternar bi bi-eye-slash';
  }

  // 6. Atribui Event Listeners
  loginForm.addEventListener('submit', simulateLoginAndRedirect);

  if (passwordToggle) {
    passwordToggle.addEventListener('click', togglePasswordVisibility);
  }
});
