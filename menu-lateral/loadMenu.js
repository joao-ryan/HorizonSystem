// HORIZON-frontend/js/loadMenu.js

// 1. Defina o caminho para o seu arquivo HTML do menu.
// CORRIGIDO: O caminho correto é apenas '../menu-lateral/index.html'
// se o script estiver sendo chamado do questionário-dados.
// Vamos usar o caminho absoluto /menu-lateral/index.html para evitar problemas de profundidade.

// Se o loadMenu.js estiver sendo chamado de questionario-dados/js/
// Caminho correto seria: ../menu-lateral/index.html
const MENU_URL = '/Horizon-frontend/menu-lateral/index.html'; // Caminho absoluto para evitar erros 404

// 2. Defina o ID do elemento em que o menu será inserido em CADA página.
const TARGET_ID = 'sidebar';

async function loadSidebar() {
  try {
    // Tenta buscar o conteúdo do menu.html
    const response = await fetch(MENU_URL);

    // Verifica se a busca foi bem-sucedida (status 200 OK)
    if (!response.ok) {
      // Mensagem de erro aprimorada
      throw new Error(`Erro ${response.status} ao carregar o menu. Caminho tentado: ${MENU_URL}`);
    }

    // Pega o conteúdo HTML do menu como texto
    const menuHTML = await response.text();

    // Localiza o elemento container na página atual (o <aside id="sidebar-container">)
    const container = document.getElementById(TARGET_ID);

    if (container) {
      // Insere o HTML do menu dentro do container.
      container.innerHTML = menuHTML;
    } else {
      console.error(`O elemento com ID '${TARGET_ID}' não foi encontrado na página. Certifique-se de que o ID está no seu HTML principal.`);
    }

  } catch (error) {
    console.error('Falha ao injetar o menu lateral:', error);
  }
}

// Garante que a função só é executada depois que o navegador termina de carregar o HTML da página.
document.addEventListener('DOMContentLoaded', loadSidebar);
