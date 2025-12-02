// HORIZON-frontend/js/checkProfileAndRedirect.js

const BACKEND_URL = 'http://127.0.0.1:5000'; // 🛠️ CORREÇÃO DE FORMATO DO IP: usa dois pontos (:)

async function checkProfileAndRedirect(token) {
  // ... (Verificação de token mantida) ...

  try {
    const response = await fetch(`${BACKEND_URL}/api/profile/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    // ... (Log e leitura de JSON mantidos) ...

    // 1. Perfil JÁ EXISTE (Status 200 OK)
    if (response.ok) {
      window.location.href = '../pagina-abas/comunicados/index.html';
      return;
    }

    // 2. Perfil NÃO EXISTE (404)
    else if (response.status === 404) {
      console.log('Perfil não encontrado (404). Redirecionando para questionário...');
      window.location.href = '../questionario-dados/index.html';
      return;
    }

    // 3. Outros Erros (401 Token Expirado, 500 Erro Servidor)
    else {
      // ... (Tratamento de erro de token mantido) ...
    }

  } catch (error) {
    // ... (Tratamento de erro geral mantido) ...
  }
}
