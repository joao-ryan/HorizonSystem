const feedbacks = [
  {
    nome: "João Pereira",
    tipo: "positivo",
    mensagem: "Excelente trabalho no projeto recente! A equipe está orgulhosa.",
    data: "11/11/2025",
  },
  {
    nome: "Marina Lopes",
    tipo: "construtivo",
    mensagem: "Tente melhorar o cumprimento dos prazos para otimizar o fluxo de entregas.",
    data: "10/11/2025",
  },
  {
    nome: "Carlos Silva",
    tipo: "positivo",
    mensagem: "Ótima comunicação e proatividade nas reuniões semanais!",
    data: "09/11/2025",
  },
  {
    nome: "Ana Ribeiro",
    tipo: "construtivo",
    mensagem: "Faltou um pouco mais de detalhes na documentação final do projeto.",
    data: "08/11/2025",
  },
  {
    nome: "Roberto Santos",
    tipo: "positivo",
    mensagem: "Sua dedicação ao projeto X foi exemplar. Parabéns pelo comprometimento!",
    data: "15/11/2025",
  },
  {
    nome: "Fernanda Costa",
    tipo: "negativo",
    mensagem: "Houve atrasos significativos na entrega do relatório mensal. Precisamos melhorar a gestão de tempo.",
    data: "12/11/2025",
  },
  {
    nome: "Paulo Mendes",
    tipo: "construtivo",
    mensagem: "Sugiro participar de treinamentos sobre as novas ferramentas de gestão de projetos.",
    data: "18/11/2025",
  },
  {
    nome: "Juliana Alves",
    tipo: "positivo",
    mensagem: "Excelente apresentação na reunião com o cliente. Muito profissional!",
    data: "20/11/2025",
  },
  {
    nome: "Ricardo Oliveira",
    tipo: "construtivo",
    mensagem: "A qualidade do código está boa, mas seria interessante adicionar mais comentários explicativos.",
    data: "14/11/2025",
  },
  {
    nome: "Beatriz Ferreira",
    tipo: "positivo",
    mensagem: "Sua capacidade de resolver problemas complexos é impressionante. Continue assim!",
    data: "22/11/2025",
  },
  {
    nome: "Marcos Souza",
    tipo: "negativo",
    mensagem: "A comunicação com a equipe precisa melhorar. Houve falhas no repasse de informações importantes.",
    data: "07/11/2025",
  },
  {
    nome: "Camila Rodrigues",
    tipo: "positivo",
    mensagem: "Adorei sua iniciativa de propor melhorias no processo. Muito proativo!",
    data: "25/11/2025",
  },
  {
    nome: "Diego Martins",
    tipo: "construtivo",
    mensagem: "Recomendo focar mais na organização das tarefas diárias para aumentar a produtividade.",
    data: "05/11/2025",
  },
  {
    nome: "Larissa Gomes",
    tipo: "positivo",
    mensagem: "Seu trabalho em equipe é excepcional. Você sempre ajuda os colegas quando necessário.",
    data: "28/11/2025",
  },
  {
    nome: "André Lima",
    tipo: "construtivo",
    mensagem: "Seria bom participar mais ativamente das reuniões de brainstorming da equipe.",
    data: "03/11/2025",
  },
  {
    nome: "Patrícia Cardoso",
    tipo: "positivo",
    mensagem: "Sua atenção aos detalhes faz toda a diferença nos resultados finais. Parabéns!",
    data: "26/11/2025",
  },
  {
    nome: "Thiago Barbosa",
    tipo: "negativo",
    mensagem: "O relatório apresentado continha vários erros que poderiam ter sido evitados com uma revisão mais cuidadosa.",
    data: "01/11/2025",
  },
  {
    nome: "Renata Dias",
    tipo: "positivo",
    mensagem: "Excelente gestão do projeto Y. Entregamos antes do prazo e com qualidade superior!",
    data: "29/11/2025",
  },
  {
    nome: "Lucas Araújo",
    tipo: "construtivo",
    mensagem: "Sugiro desenvolver habilidades de liderança através de cursos e workshops disponíveis.",
    data: "16/11/2025",
  },
  {
    nome: "Gabriela Moreira",
    tipo: "positivo",
    mensagem: "Sua criatividade nas soluções propostas sempre surpreende positivamente. Continue inovando!",
    data: "30/11/2025",
  }
];

// Renderizar feedbacks
const container = document.getElementById("feedbackContainer");
const searchInput = document.getElementById("searchInput");

// Calcular e exibir estatísticas
function updateStats() {
  const total = feedbacks.length;
  const positivos = feedbacks.filter(f => f.tipo === "positivo").length;
  const construtivos = feedbacks.filter(f => f.tipo === "construtivo").length;
  const negativos = feedbacks.filter(f => f.tipo === "negativo").length;

  document.getElementById("totalFeedbacks").textContent = total;
  document.getElementById("positiveFeedbacks").textContent = positivos;
  document.getElementById("constructiveFeedbacks").textContent = construtivos;

  const percentPos = total > 0 ? Math.round((positivos / total) * 100) : 0;
  const percentConst = total > 0 ? Math.round((construtivos / total) * 100) : 0;

  document.getElementById("percentPositivos").textContent = `${percentPos}% do total`;
  document.getElementById("percentConstrutivos").textContent = `${percentConst}% do total`;
}

function renderFeedbacks(lista) {
  if (!container) {
    console.error("Container de feedbacks não encontrado!");
    return;
  }

  container.innerHTML = "";
  if (lista.length === 0) {
    container.innerHTML = `
      <div class="feedback-card">
        <div class="feedback-content">
          <i class="bi bi-emoji-frown"></i> Nenhum feedback encontrado.
        </div>
      </div>`;
    return;
  }

  lista.forEach((fb) => {
    const card = document.createElement("div");
    card.classList.add("feedback-card");

    card.innerHTML = `
      <div class="feedback-header">
        <h3><i class="bi bi-person-circle"></i> ${fb.nome}</h3>
        <div class="type ${fb.tipo}">
          <i class="bi ${fb.tipo === "positivo" ? "bi-hand-thumbs-up" : fb.tipo === "negativo" ? "bi-hand-thumbs-down" : "bi-exclamation-triangle"}"></i>
          ${fb.tipo.charAt(0).toUpperCase() + fb.tipo.slice(1)}
        </div>
      </div>
      <div class="feedback-content">${fb.mensagem}</div>
      <div class="feedback-footer">
        <span><i class="bi bi-calendar-event"></i>${fb.data}</span>
        <span>ID: ${Math.floor(Math.random() * 10000)}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

// Busca
const searchBtn = document.getElementById("searchBtn");
if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    const termo = searchInput.value.toLowerCase();
    const filtrado = feedbacks.filter(
      (f) =>
        f.nome.toLowerCase().includes(termo) ||
        f.mensagem.toLowerCase().includes(termo) ||
        f.tipo.toLowerCase().includes(termo)
    );
    renderFeedbacks(filtrado);
  });
}

// Render inicial
updateStats();
renderFeedbacks(feedbacks);
