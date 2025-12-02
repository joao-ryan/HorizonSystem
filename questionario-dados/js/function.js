document.addEventListener('DOMContentLoaded', function () {

  // URL base do seu backend (CORRIGIDO)
  const BACKEND_URL = 'http://127.0.0.1:5000';

  // Variáveis globais para Tagify (inicializadas mais tarde)
  let tagifyAreasFormacao;
  let tagifyAreasAtuacao;
  let tagifyObjetivos;

  // =========================================================
  // 1. INICIALIZAÇÃO SWIPER E PROGRESSE BAR
  // =========================================================

  const swiper = new Swiper('.mySwiper', {
    slidesPerView: 1,
    // Bloqueia o arrastar para garantir que a validação funcione
    allowTouchMove: false,
    spaceBetween: 16,
    speed: 420,
    pagination: false,
    navigation: false,
    autoHeight: true,
  });

  const totalEtapas = 6;
  const barra = document.getElementById('barraProgresso');
  const textoProgresso = document.getElementById('textoProgresso');

  function atualizaProgresso(indiceZeroBased) {
    const etapa = indiceZeroBased + 1;
    const percent = Math.round((etapa / totalEtapas) * 100);
    barra.style.width = percent + '%';
    textoProgresso.textContent = `Etapa ${etapa} de ${totalEtapas}`;
  }

  atualizaProgresso(0);

  // =========================================================
  // 2. FUNÇÃO DE VALIDAÇÃO DE ETAPA
  // =========================================================

  /**
   * Valida os campos obrigatórios da etapa atual (index) antes de avançar.
   * Retorna true se todos os campos 'required' estiverem preenchidos.
   */
  function validaEtapa(index) {
    // Encontra o slide atual pelo data-etapa (index + 1)
    const currentSlide = document.querySelector(`.swiper-slide[data-etapa="${index + 1}"]`);
    if (!currentSlide) return true;

    // Busca todos os inputs, selects e textareas marcados como required
    const requiredInputs = currentSlide.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
      // Verifica se o campo está vazio, ignorando espaços em branco
      if (!input.value || input.value.trim() === '' || (input.type === 'checkbox' && !input.checked)) {
        isValid = false;
        input.classList.add('campo-erro'); // Adiciona classe visual de erro
      } else {
        input.classList.remove('campo-erro');
      }
    });

    if (!isValid) {
      alert('Por favor, preencha todos os campos obrigatórios antes de avançar.');
    }

    return isValid;
  }


  // =========================================================
  // 3. INICIALIZAÇÃO DO TAGIFY
  // =========================================================

  const areasFormacaoInput = document.getElementById('areasFormacao');
  const areasAtuacaoInput = document.getElementById('areasAtuacao');
  const objetivosInput = document.getElementById('objetivos');

  // Inicialização do Tagify para campos que aceitam múltiplas tags
  tagifyAreasFormacao = areasFormacaoInput ? new Tagify(areasFormacaoInput) : { value: [] };
  tagifyAreasAtuacao = areasAtuacaoInput ? new Tagify(areasAtuacaoInput) : { value: [] };
  tagifyObjetivos = objetivosInput ? new Tagify(objetivosInput) : { value: [] };


  // =========================================================
  // 4. FUNÇÕES DE UX E INTERFACE
  // =========================================================

  // A. Força da Senha (Requer zxcvbn CDN)
  const passwordInput = document.getElementById('senha');
  const barraSenha = document.getElementById('barraSenha');
  const textoSenha = document.getElementById('textoSenha');

  if (passwordInput) {
    passwordInput.addEventListener('input', () => {
      const password = passwordInput.value;
      if (password.length === 0) {
        barraSenha.style.width = '0%';
        barraSenha.style.backgroundColor = '#6e25eb';
        textoSenha.textContent = 'Força: —';
        return;
      }

      // AVALIAÇÃO DA SENHA com zxcvbn
      const result = zxcvbn(password);
      const score = result.score; // 0 a 4
      const percent = (score + 1) * 20;

      let cor = '';
      let texto = '';

      switch (score) {
        case 0: cor = '#ef4444'; texto = 'Força: Muito fraca'; break; // Vermelho
        case 1: cor = '#f97316'; texto = 'Força: Fraca'; break; // Laranja
        case 2: cor = '#facc15'; texto = 'Força: Razoável'; break; // Amarelo
        case 3: cor = '#84cc16'; texto = 'Força: Boa'; break; // Verde Claro
        case 4: cor = '#22c55e'; texto = 'Força: Excelente'; break; // Verde Escuro
        default: cor = '#6e25eb'; texto = 'Força: —';
      }

      barraSenha.style.width = percent + '%';
      barraSenha.style.backgroundColor = cor;
      textoSenha.textContent = texto;
    });
  }

  // B. Upload de Arquivos (Currículo)
  const cvInput = document.getElementById('cv');
  const cvNomeDiv = document.getElementById('cvNome');

  if (cvInput) {
    cvInput.addEventListener('change', () => {
      if (cvInput.files.length > 0) {
        cvNomeDiv.textContent = `Arquivo selecionado: ${cvInput.files[0].name}`;
      } else {
        cvNomeDiv.textContent = '';
      }
    });
  }

  // C. Upload de Arquivos (Foto de Perfil - Preview)
  const fotoInput = document.getElementById('foto');
  const previewFotoDiv = document.getElementById('previewFoto');

  if (fotoInput) {
    fotoInput.addEventListener('change', () => {
      const file = fotoInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          previewFotoDiv.innerHTML = `<img src="${e.target.result}" alt="Preview Foto" style="max-width: 80px; max-height: 80px; border-radius: 50%; object-fit: cover;">`;
        };
        reader.readAsDataURL(file);
      } else {
        previewFotoDiv.innerHTML = '';
      }
    });
  }


  // =========================================================
  // 5. CONEXÃO DOS BOTÕES DE NAVEGAÇÃO (PROBLEMA DO 'PRÓXIMO' RESOLVIDO)
  // =========================================================

  // Botões 'Próxima' (classe .btn-proxima)
  document.querySelectorAll('.btn-proxima').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      // RASTREAMENTO: Verifica o resultado da validação no console
      const validacaoPassou = validaEtapa(swiper.realIndex);
      console.log('Resultado da validação (para debug):', validacaoPassou);

      if (!validacaoPassou) {
        return; // Impede o avanço se a validação falhar
      }

      // Avança para o próximo slide
      swiper.slideNext();
      atualizaProgresso(swiper.realIndex);
    });
  });

  // Botões 'Voltar' (classe .btn-voltar)
  document.querySelectorAll('.btn-voltar').forEach(button => {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      swiper.slidePrev();
      atualizaProgresso(swiper.realIndex);
    });
  });


  // =========================================================
  // 6. FUNÇÃO DE MONTAGEM DOS DADOS (SEM EMAIL/SENHA)
  // =========================================================
  function montarObjetoDados() {
    // Coleta os dados de forma segura, assumindo que Tagify.value está no formato correto
    return {
      nome: document.getElementById('nome').value.trim(),
      nascimento: document.getElementById('nascimento').value,
      genero: document.getElementById('genero').value,
      nacionalidade: document.getElementById('nacionalidade').value,
      endereco: document.getElementById('endereco').value.trim(),
      cidade: document.getElementById('cidade').value.trim(),
      estado: document.getElementById('estado').value,
      bairro: document.getElementById('bairro').value.trim(),
      cep: document.getElementById('cep').value.trim(),
      escolaridade: document.getElementById('escolaridade').value,
      possuiFaculdade: document.getElementById('possuiFaculdade').value,
      areasFormacao: tagifyAreasFormacao.value.map(t => t.value),
      instituicao: document.getElementById('instituicao').value.trim(),
      cargo: document.getElementById('cargo').value,
      tempoExp: document.getElementById('tempoExp').value,
      areasAtuacao: tagifyAreasAtuacao.value.map(t => t.value),
      // Múltipla seleção: mapeia as opções selecionadas
      tipoEmpresa: Array.from(document.getElementById('tipoEmpresa').selectedOptions).map(o => o.value),
      definicao: document.getElementById('definicao').value,
      modalidade: document.getElementById('modalidade').value,
      valoriza: document.getElementById('valoriza').value,
      objetivos: tagifyObjetivos.value.map(t => t.value),

      // Campos de Etapa 6 que devem ser enviados:
      email: document.getElementById('email').value.trim(),
      senha: document.getElementById('senha').value.trim(),

      // Arquivos precisam ser tratados separadamente (FormData), mas para o objeto JSON:
      cvAnexado: cvInput.files.length > 0 ? cvInput.files[0].name : null,
      fotoAnexada: fotoInput.files.length > 0 ? fotoInput.files[0].name : null,

      enviadoEm: new Date().toISOString()
    };
  }


  // =========================================================
  // 7. FUNÇÃO CENTRAL: ENVIO PARA DEMO (SEM BACKEND)
  // =========================================================
  async function enviarPerfilParaBackend() {
    // Valida a última etapa (índice 5 = Etapa 6) antes de enviar
    if (!validaEtapa(5)) return;

    const token = localStorage.getItem('token');

    if (!token) {
      console.log('⚠️ Token não encontrado, mas continuando em modo demo...');
    }

    // MODO DEMO: Salva os dados no localStorage
    const dadosDoPerfil = montarObjetoDados();

    try {
      // Salva o perfil completo no localStorage
      localStorage.setItem('userProfile', JSON.stringify(dadosDoPerfil));
      localStorage.setItem('profileCompleted', 'true');

      console.log('✅ Perfil salvo com sucesso (modo demo):', dadosDoPerfil);

      // Simula um pequeno delay de processamento
      await new Promise(resolve => setTimeout(resolve, 800));

      // Redireciona automaticamente para Comunicados
      console.log('🚀 Redirecionando para Comunicados...');
      window.location.href = '../pagina-abas/comunicados/index.html';

    } catch (error) {
      console.error('Erro ao salvar perfil (modo demo):', error);
      alert('Erro ao salvar o perfil. Por favor, tente novamente.');
    }
  }


  // =========================================================
  // 8. EVENT LISTENERS DE SUBMISSÃO E CONTROLES FINAIS
  // =========================================================

  // BOTÃO ENVIAR CADASTRO (último botão no swiper-slide)
  document.getElementById('botaoEnviar').addEventListener('click', function (e) {
    e.preventDefault();

    // Validação da Etapa 6 (índice 5)
    if (!validaEtapa(5)) return;

    const data = montarObjetoDados();
    document.getElementById('resumoJSON').textContent = JSON.stringify(data, null, 2);

    // Esconde o Swiper e mostra o Resumo
    document.querySelector('.mySwiper').style.display = 'none';
    document.getElementById('resumo').style.display = 'block';

    barra.style.width = '100%';
    textoProgresso.textContent = 'Concluído';
  });

  // BOTÃO SALVAR (no Resumo) -> ESTE FAZ O ENVIO REAL
  // NOTE: Se você já implementou o envio real no botãoEnviar, pode remover o bloco #resumo
  document.getElementById('botaoSalvar').addEventListener('click', enviarPerfilParaBackend);

  // Botão 'Novo Cadastro' (Recarregar)
  document.getElementById('botaoNovo').addEventListener('click', () => {
    location.reload();
  });

});
