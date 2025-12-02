document.addEventListener('DOMContentLoaded', () => {
  // 1. Seleciona Elementos Importantes
  const registerForm = document.getElementById('registerForm');
  const nomeCompletoInput = document.getElementById('nomeCompleto');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const termsCheckbox = document.getElementById('terms');

  const registerButton = document.querySelector('.botao-login');
  const allInputs = registerForm.querySelectorAll('input');

  // URL para onde o usuário será redirecionado após o "registro"
  const REDIRECT_URL = '/Horizon-frontend/questionario-dados/index.html';

  // --- Funções de Ajuda ---

  // Exibe a mensagem de erro para o campo específico
  const displayError = (id, message) => {
    const errorElement = document.getElementById(id + 'Error');
    if (errorElement) {
      errorElement.textContent = message;
    }
  };

  // Limpa todas as mensagens de erro
  const clearErrors = () => {
    allInputs.forEach(input => {
      const errorId = input.id + 'Error';
      displayError(input.id, '');
    });
    displayError('terms', '');
  };

  // Função de Toggle de Senha (Reutilizada do Login)
  const setupPasswordToggle = (inputElementId, toggleButtonId) => {
    const input = document.getElementById(inputElementId);
    const toggleButton = document.getElementById(toggleButtonId);

    // Inicializa o ícone (olho fechado)
    if (toggleButton) {
      const iconSpan = toggleButton.querySelector('.icone-alternar');
      if (iconSpan) {
        iconSpan.className = 'icone-alternar bi bi-eye-slash';
      }
    }

    if (input && toggleButton) {
      toggleButton.addEventListener('click', () => {
        const type = input.type === 'password' ? 'text' : 'password';
        input.type = type;

        const iconSpan = toggleButton.querySelector('.icone-alternar');
        if (iconSpan) {
          // Alterna o ícone
          iconSpan.className = type === 'password' ? 'icone-alternar bi bi-eye-slash' : 'icone-alternar bi bi-eye';
        }
      });
    }
  };

  setupPasswordToggle('password', 'passwordToggle');
  setupPasswordToggle('confirmPassword', 'confirmPasswordToggle');


  // 2. Função de Simulação de Registro e Redirecionamento
  const simulateRegistrationAndRedirect = (event) => {
    event.preventDefault();

    clearErrors();
    let isValid = true;

    // Validação Simples de Campos Obrigatórios
    if (nomeCompletoInput.value.trim() === '') {
      displayError('nomeCompleto', 'O nome completo é obrigatório.');
      isValid = false;
    }

    if (emailInput.value.trim() === '' || !emailInput.value.includes('@')) {
      displayError('email', 'E-mail corporativo inválido.');
      isValid = false;
    }

    if (passwordInput.value.length < 6) {
      displayError('password', 'A senha deve ter pelo menos 6 caracteres.');
      isValid = false;
    }

    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === '') {
      displayError('confirmPassword', 'As senhas não coincidem.');
      isValid = false;
    }

    if (!termsCheckbox.checked) {
      displayError('terms', 'Você deve aceitar os Termos de Serviço.');
      isValid = false;
    }

    // Simulação da validação do Telefone (apenas verifica se não está vazio)
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput && telefoneInput.value.trim() === '') {
      displayError('telefone', 'O telefone é obrigatório.');
      isValid = false;
    }


    if (!isValid) {
      // Se a validação falhar, encerra
      return;
    }

    // 3. Simulação de Processamento do Servidor

    // Desativa o botão e exibe o estado de carregamento
    registerButton.disabled = true;
    registerButton.classList.add('carregando');
    registerButton.querySelector('.texto-botao').textContent = 'Registrando...';

    // Simula o tempo de processamento (2 segundos)
    setTimeout(() => {
      // 4. Redirecionamento Final

      // Oculta o formulário principal e exibe uma mensagem de sucesso temporária
      const cardLogin = document.querySelector('.card-login');
      if (cardLogin) {
        cardLogin.innerHTML = `
                    <div class="mensagem-sucesso" style="display: flex; flex-direction: column; align-items: center; text-align: center; padding: 40px;">
                        <div class="icone-sucesso" style="font-size: 3rem; color: #10b981; margin-bottom: 20px;">✓</div>
                        <h3>Pré-Registro Concluído!</h3>
                        <p>Agora precisamos de alguns dados para personalizar sua experiência. Redirecionando...</p>
                    </div>
                `;
      }

      // Realiza o redirecionamento após um pequeno delay para a mensagem ser vista
      setTimeout(() => {
        window.location.href = REDIRECT_URL;
      }, 1500); // 1.5 segundo para a mensagem de sucesso

    }, 2000); // 2000 milissegundos = 2 segundos para o registro
  };

  // 5. Atribui Event Listener
  registerForm.addEventListener('submit', simulateRegistrationAndRedirect);
});
