document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-registro');
  const phoneInputField = document.getElementById("telefone");
  const phoneErrorDisplay = document.getElementById("erro-telefone");
  const togglePassword = document.getElementById('alternar-senha');
  const passwordInput = document.getElementById('senha');

  // 1. Inicializa o intl-tel-input
  const phoneInput = window.intlTelInput(phoneInputField, {
    initialCountry: "auto", // Tenta detectar o país
    geoIpLookup: function (callback) {
      // Simulação: em produção, você usaria um serviço de geolocalização
      // Para o exemplo, definimos um valor padrão ou detectado
      fetch("https://ipapi.co/json")
        .then(res => res.json())
        .then(data => callback(data.country_code))
        .catch(() => callback("br")); // Fallback para Brasil
    },
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js",
    separateDialCode: true, // Separa o código de discagem do número
    preferredCountries: ["br", "pt", "us"],
  });

  // 2. Adiciona lógica para o efeito de "Label Flutuante"
  const phoneLabel = document.querySelector('.label-telefone');

  // A ITI adiciona classes que indicam se o campo está vazio ou não
  const updatePhoneLabelState = () => {
    // Remove a classe 'iti__selected-flag' que a ITI adiciona para evitar conflitos de estilo
    const flagContainer = document.querySelector('.input-telefone-global .iti__flag-container');
    if (flagContainer) {
      flagContainer.classList.remove('iti__selected-flag');
    }

    if (phoneInputField.value) {
      // Adiciona uma classe que o CSS usa para forçar a label a flutuar quando há valor
      phoneInputField.classList.add('has-value');
    } else {
      phoneInputField.classList.remove('has-value');
    }
  };

  // Monitora a mudança no input
  phoneInputField.addEventListener('input', updatePhoneLabelState);
  phoneInputField.addEventListener('focus', updatePhoneLabelState);
  phoneInputField.addEventListener('blur', updatePhoneLabelState);

  // Executa no carregamento inicial para o caso de um valor pré-preenchido
  setTimeout(updatePhoneLabelState, 100);

  // 3. Validação Básica do Formulário
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validação do Telefone
    let isPhoneValid = phoneInput.isValidNumber();

    if (!isPhoneValid) {
      phoneErrorDisplay.textContent = 'Número de telefone inválido.';
      phoneErrorDisplay.classList.add('show');
      phoneInputField.parentElement.parentElement.classList.add('error');
      console.error("Erro no telefone:", phoneInput.getValidationError());
      return;
    } else {
      phoneErrorDisplay.classList.remove('show');
      phoneInputField.parentElement.parentElement.classList.remove('error');
    }

    // Simular processamento/loading
    const button = document.getElementById('botao-registro');
    button.classList.add('loading');

    console.log("Dados do Registro (Simulação):", {
      nome: document.getElementById('nome').value,
      email: document.getElementById('email').value,
      telefoneCompleto: phoneInput.getNumber(),
      telefonePais: phoneInput.getSelectedCountryData().iso2,
      senha: '***' // Senha não deve ser logada
    });

    // Simulação de Sucesso após 2 segundos
    setTimeout(() => {
      document.querySelector('.card-login').style.display = 'none';
      document.getElementById('sucesso-mensagem').classList.add('show');
      button.classList.remove('loading');
    }, 2000);
  });

  // 4. Lógica para Alternar Senha
  togglePassword.addEventListener('click', function () {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Alterna o ícone
    const icon = this.querySelector('.icone-alternar');
    icon.classList.toggle('show-password');
  });

});
