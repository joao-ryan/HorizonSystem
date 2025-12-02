🌐 Horizon – Sistema de RH

Sistema completo de Recursos Humanos com páginas de login, registro, dashboard, usuários, comunicados, feedbacks e gerenciamento interno.
Desenvolvido em HTML, CSS e JavaScript, com foco em organização, modularidade e fácil manutenção.

📁 Estrutura do Projeto
Horizon-frontend/
│
├── landing/
│   ├── img/                 # Imagens da página inicial
│   ├── index.html           # Landing page do sistema
│   ├── landing.js           # Animações e scripts da landing
│   └── style.css            # Estilos da landing page
│
├── login-autentic/          # Páginas e scripts de autenticação do usuário
│
├── register-autentic/       # Página de registro de novos usuários
│
├── menu-lateral/            # Template e scripts do menu lateral
│
├── navbar/                  # Top navbar usada nas páginas internas
│
├── pagina-abas/
│   ├── comunicados/         # Página de avisos e comunicados internos
│   ├── dashboard/           # Painel principal com cards e dados
│   ├── editar-perfil/       # Edição dos dados do colaborador
│   ├── feedbacks/           # Feedbacks disponíveis para o usuário
│   ├── meu-feedback/        # Página onde o usuário visualiza seus feedbacks
│   ├── PDI/                 # Plano de Desenvolvimento Individual
│   ├── relatorios/          # Relatórios internos
│   └── usuarios/            # Lista, edição e gerenciamento de usuários
│
├── questionario-dados/      # Formulário para coleta de dados e questionários
│
├── global.css               # Estilos globais usados em todas as páginas internas
│
├── teste-dados.html         # Arquivo de testes e experimentações
│
└── README.txt               # Observações gerais / rascunho antigo

🧩 Funcionalidades Principais

✔ Página inicial moderna e responsiva
✔ Login e registro de usuários
✔ Dashboard com abas e sessões organizadas
✔ Sistema de feedbacks (envio, recebimento, histórico)
✔ Página de comunicados internos
✔ Editor de perfil do colaborador
✔ Página de relatórios
✔ Gestão de usuários (admin)
✔ Questionários e coleta de dados
✔ Design modular (cada página em sua pasta)
✔ Uso de CSS global para padronizar o estilo

🛠️ Tecnologias Utilizadas

HTML5

CSS3

JavaScript Puro

Estrutura modular com pastas organizadas

Componentização simples (navbar/menu reutilizáveis)

🚀 Como rodar o projeto

Baixe ou clone o repositório:

git clone https://github.com/SeuUsuario/HorizonSistemaRH.git


Abra a pasta Horizon-frontend.

Clique duas vezes no arquivo:

landing/index.html


Todo o sistema funciona apenas com front-end (sem necessidade de build).

📌 Próximos Passos (futuras melhorias)

Integração com backend (Node.js + Express + MongoDB)

Autenticação real com JWT / Cookies

Dashboard com gráficos

Sistema completo de permissões e cargos

Tema dark/light

Deploy no Netlify / Vercel
