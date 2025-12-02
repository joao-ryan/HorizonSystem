// ===== DADOS FICTÍCIOS: Feedbacks Enviados =====
const feedbacksEnviados = [
  {
    id: 1,
    destinatario: "Ana Silva",
    cargo: "Desenvolvedora Frontend",
    tipo: "positivo",
    competencias: {
      comunicacao: 5,
      trabalhoEquipe: 5,
      proatividade: 4,
      qualidadeTecnica: 5
    },
    comentarios: "Ana tem demonstrado excelente domínio técnico e sempre está disposta a ajudar a equipe.",
    data: "15/11/2025"
  },
  {
    id: 2,
    destinatario: "Bruno Costa",
    cargo: "Designer UX/UI",
    tipo: "construtivo",
    competencias: {
      comunicacao: 4,
      trabalhoEquipe: 3,
      proatividade: 4,
      qualidadeTecnica: 5
    },
    comentarios: "Bruno tem ótimas habilidades de design, mas poderia participar mais ativamente das reuniões de equipe.",
    data: "10/11/2025"
  },
  {
    id: 3,
    destinatario: "Carla Dias",
    cargo: "Gerente Financeira",
    tipo: "positivo",
    competencias: {
      comunicacao: 5,
      trabalhoEquipe: 5,
      proatividade: 5,
      qualidadeTecnica: 5
    },
    comentarios: "Carla é uma líder exemplar. Sua gestão do departamento financeiro é impecável.",
    data: "22/11/2025"
  },
  {
    id: 4,
    destinatario: "Daniel Rocha",
    cargo: "Vendedor Sênior",
    tipo: "positivo",
    competencias: {
      comunicacao: 5,
      trabalhoEquipe: 4,
      proatividade: 5,
      qualidadeTecnica: 4
    },
    comentarios: "Daniel superou as metas de vendas do trimestre. Excelente performance!",
    data: "05/11/2025"
  },
  {
    id: 5,
    destinatario: "Fernanda Lima",
    cargo: "Analista de Marketing",
    tipo: "construtivo",
    competencias: {
      comunicacao: 4,
      trabalhoEquipe: 4,
      proatividade: 3,
      qualidadeTecnica: 4
    },
    comentarios: "Fernanda tem boas ideias, mas precisa ser mais proativa na execução das campanhas.",
    data: "18/11/2025"
  },
  {
    id: 6,
    destinatario: "Gabriel Santos",
    cargo: "Desenvolvedor Backend",
    tipo: "positivo",
    competencias: {
      comunicacao: 4,
      trabalhoEquipe: 5,
      proatividade: 5,
      qualidadeTecnica: 5
    },
    comentarios: "Gabriel é extremamente competente tecnicamente e sempre entrega código de alta qualidade.",
    data: "28/11/2025"
  },
  {
    id: 7,
    destinatario: "Helena Oliveira",
    cargo: "Coordenadora de RH",
    tipo: "positivo",
    competencias: {
      comunicacao: 5,
      trabalhoEquipe: 5,
      proatividade: 5,
      qualidadeTecnica: 4
    },
    comentarios: "Helena tem feito um trabalho excepcional na gestão de pessoas e processos de RH.",
    data: "12/11/2025"
  },
  {
    id: 8,
    destinatario: "Igor Mendes",
    cargo: "Analista de Suporte",
    tipo: "construtivo",
    competencias: {
      comunicacao: 3,
      trabalhoEquipe: 4,
      proatividade: 3,
      qualidadeTecnica: 4
    },
    comentarios: "Igor resolve bem os problemas técnicos, mas precisa melhorar a comunicação com os usuários.",
    data: "08/11/2025"
  }
];

// Função para renderizar feedbacks enviados na página
function renderFeedbacksEnviados() {
  const container = document.getElementById('feedbacks-enviados-lista');

  if (!container) return; // Se o elemento não existir, não faz nada

  if (feedbacksEnviados.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Você ainda não enviou nenhum feedback.</p>';
    return;
  }

  container.innerHTML = feedbacksEnviados.map(fb => `
    <div class="feedback-enviado-card" style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
        <div>
          <h4 style="margin: 0 0 5px 0; color: #333;">${fb.destinatario}</h4>
          <p style="margin: 0; color: #666; font-size: 0.9rem;">${fb.cargo}</p>
        </div>
        <span class="badge-${fb.tipo}" style="padding: 5px 12px; border-radius: 20px; font-size: 0.85rem; background: ${fb.tipo === 'positivo' ? '#22c55e' : '#f59e0b'}; color: white;">
          ${fb.tipo.charAt(0).toUpperCase() + fb.tipo.slice(1)}
        </span>
      </div>
      <div style="margin-bottom: 10px;">
        <p style="margin: 0; color: #555; font-size: 0.95rem;">${fb.comentarios}</p>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid #eee;">
        <span style="color: #888; font-size: 0.85rem;">📅 ${fb.data}</span>
        <span style="color: #888; font-size: 0.85rem;">⭐ Média: ${((fb.competencias.comunicacao + fb.competencias.trabalhoEquipe + fb.competencias.proatividade + fb.competencias.qualidadeTecnica) / 4).toFixed(1)}</span>
      </div>
    </div>
  `).join('');
}

// Renderiza automaticamente quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
  // Elementos do Modal
  const feedbackModal = document.getElementById('feedback-modal');
  const openModalBtn = document.getElementById('open-modal-btn');
  const closeButtons = document.querySelectorAll('[data-action="close"]');

  // Elementos de Navegação do Modal
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const nextButton = document.querySelector('.btn-proximo');
  const backButton = document.querySelector('.btn-voltar');
  const infoForm = document.getElementById('info-form');

  // Elementos de Avaliação
  const starRatings = document.querySelectorAll('.rating');

  // ===========================================
  // 1. Lógica de Abertura/Fechamento do Modal
  // ===========================================

  // Abrir o Modal
  openModalBtn.addEventListener('click', () => {
    feedbackModal.classList.add('active');
    // Opcional: Impedir a rolagem do body quando o modal estiver aberto
    document.body.style.overflow = 'hidden';
  });

  // Fechar o Modal (botões "X" e "Cancelar")
  closeButtons.forEach(button => {
    button.addEventListener('click', () => {
      feedbackModal.classList.remove('active');
      document.body.style.overflow = '';
      switchTab('informacoes'); // Volta para a primeira aba ao fechar
    });
  });

  // Fechar ao clicar fora do modal (no overlay)
  feedbackModal.addEventListener('click', (e) => {
    if (e.target === feedbackModal) {
      feedbackModal.classList.remove('active');
      document.body.style.overflow = '';
      switchTab('informacoes');
    }
  });

  // ===========================================
  // 2. Lógica de Troca de Abas (Informações/Avaliações)
  // ===========================================

  function switchTab(targetId) {
    // Desativa todos os botões e conteúdos
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Ativa o botão e o conteúdo alvo
    const targetButton = document.querySelector(`.tab-btn[data-tab="${targetId}"]`);
    const targetContent = document.getElementById(targetId);

    if (targetButton && targetContent) {
      targetButton.classList.add('active');
      targetContent.classList.add('active');
      // Rola o conteúdo do modal para o topo ao trocar de aba
      feedbackModal.querySelector('.feedback-container').scrollTop = 0;
    }
  }

  // Navegação via clique nas abas
  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      const targetTab = e.target.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Botão "Próximo: Avaliações"
  nextButton.addEventListener('click', (e) => {
    // Validação HTML5 nativa dos campos obrigatórios
    if (infoForm.checkValidity()) {
      const nextTabId = e.target.getAttribute('data-next-tab');
      switchTab(nextTabId);
    } else {
      // Se inválido, o navegador mostra as mensagens de erro
      infoForm.reportValidity();
    }
  });

  // Botão "Voltar"
  backButton.addEventListener('click', (e) => {
    const prevTabId = e.target.getAttribute('data-prev-tab');
    switchTab(prevTabId);
  });

  // ===========================================
  // 3. Lógica de Avaliação por Estrelas
  // ===========================================

  starRatings.forEach(ratingContainer => {
    const stars = ratingContainer.querySelectorAll('i');
    // Inicializa o rating atual (se fosse persistente, viria do banco)
    let currentRating = 0;

    stars.forEach((star, index) => {
      // Clique para definir a nota
      star.addEventListener('click', () => {
        currentRating = index + 1;
        updateStars(stars, currentRating);
        // Aqui você enviaria a nota para um input hidden ou para o estado JS do formulário.
        // console.log(`Competência ${ratingContainer.dataset.competency}: ${currentRating} estrelas`);
      });

      // Hover (efeito visual)
      star.addEventListener('mouseover', () => {
        updateStars(stars, index + 1);
      });

      // Mouse out (volta para a nota atual)
      star.addEventListener('mouseout', () => {
        updateStars(stars, currentRating);
      });
    });
  });

  // Função auxiliar para pintar as estrelas
  function updateStars(stars, ratingValue) {
    stars.forEach((star, index) => {
      if (index < ratingValue) {
        star.classList.remove('far'); // Vazias
        star.classList.add('fas');  // Preenchidas
      } else {
        star.classList.remove('fas');
        star.classList.add('far');
      }
    });
  }

  // Inicializa a primeira aba como ativa
  switchTab('informacoes');

  // Renderiza feedbacks enviados (se houver container na página)
  renderFeedbacksEnviados();
});
