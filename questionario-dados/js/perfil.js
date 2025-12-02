//

// HORIZON-frontend/questionario-dados/js/perfil.js

document.addEventListener('DOMContentLoaded', function () {
  // ... (Variáveis Swiper, progresso, Tagify mantidas) ...

  // ... (Funções atualizaProgresso, validaEtapa mantidas) ...

  // ... (Inicialização do Tagify mantida) ...

  // ... (Conexão dos Botões 'Próxima' e 'Voltar' mantidas) ...


  // =========================================================
  // 5. FUNÇÃO DE MONTAGEM DOS DADOS (CORRIGIDA)
  // REMOVEMOS EMAIL E SENHA, que já estão no usuário do token.
  // =========================================================
  function montarObjetoDados() {
    return {
      nome: document.getElementById('nome').value.trim(),
      nascimento: document.getElementById('nascimento').value,
      genero: document.getElementById('genero').value,
      // ... (restante dos campos mantidos) ...

      areasAtuacao: tagifyAreasAtuacao.value.map(t => t.value),
      tipoEmpresa: Array.from(document.getElementById('tipoEmpresa').selectedOptions).map(o => o.value),
      definicao: document.getElementById('definicao').value,
      modalidade: document.getElementById('modalidade').value,
      valoriza: document.getElementById('valoriza').value,
      objetivos: tagifyObjetivos.value.map(t => t.value),

      // 🛑 REMOVIDOS: email e senha. O Backend sabe quem é o usuário pelo Token.
      // email: document.getElementById('email').value.trim(),
      // senha: document.getElementById('senha').value.trim(),

      enviadoEm: new Date().toISOString()
    };
  }


  // =========================================================
  // 6. FUNÇÃO CENTRAL: ENVIO REAL PARA O BACKEND (FINALIZADA)
  // =========================================================
  async function enviarPerfilParaBackend() {
    if (!validaEtapa(5)) return; // Valida a última etapa

    const token = localStorage.getItem('token');

    if (!token) {
      alert('Acesso negado: Token de autenticação não encontrado. Redirecionando...');
      window.location.href = '../login-autentic/index.html';
      return;
    }

    const dadosDoPerfil = montarObjetoDados();

    try {
      const response = await fetch('http://127.0.0.1:5000/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Envia o token salvo no login/registro
        },
        body: JSON.stringify(dadosDoPerfil)
      });

      if (response.ok) {
        alert('🚀 Perfil salvo com sucesso! Redirecionando para Comunicados.');
        window.location.href = '../pagina-abas/comunicados/index.html';

      } else {
        const errorData = await response.json();
        console.error('Erro do Backend:', errorData);
        // Exibe uma mensagem de erro útil, especialmente se for erro de validação do Mongoose/Schema
        alert(`Erro ao salvar: ${errorData.msg || errorData.message || response.statusText}. Verifique o console.`);
      }
    } catch (error) {
      console.error('Erro de rede ou envio:', error);
      alert('Erro de conexão com o servidor. Verifique se o backend está rodando.');
    }
  }


  // =========================================================
  // 7. EVENT LISTENERS DE SUBMISSÃO E CONTROLES FINAIS (CORRIGIDO)
  // =========================================================

  // AÇÃO DE SALVAR REAL: Envia os dados para o backend (Agora funcional)
  document.getElementById('botaoSalvar').addEventListener('click', enviarPerfilParaBackend);

  // ... (Restante dos event listeners mantidos) ...

});
