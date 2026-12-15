# LearnHub — P2

Projeto individual de Programação Web. Aplicação de aprendizagem online com uma página de apresentação em HTML/CSS/JavaScript nativo, uma SPA React/Vite e a API LMS anterior em Express/Sequelize/PostgreSQL.

## Estado desta versão

- Página de apresentação responsiva (Flexbox e Grid) com perguntas frequentes interativas.
- SPA com catálogo, pesquisa por título, página de detalhe e listas de módulos/aulas.
- Três componentes reutilizáveis: Navbar, CourseCard e StatusMessage.
- Estados de carregamento, vazio e erro; botão de nova tentativa.
- API original reutilizada e ampliada com GET /courses, GET /courses/:id, GET /courses/:id/modules e GET /modules/:id/lessons.
- Por fazer: multimédia acessível, inscrição via formulário, conclusão de aulas, progresso na interface, testes de Lighthouse, publicação.

## Organização

- `api/`: servidor Express, modelos Sequelize, controllers e rotas originais.
- `frontend/`: página estática (`index.html`) e SPA (`app.html`), CSS e código React.

## Como executar no Windows

Pré-requisitos: Node.js 20 ou 22 (ou superior compatível), npm, PostgreSQL/pgAdmin e uma base de dados chamada `lms`.

1. No pgAdmin, confirma que o servidor está em execução e que a base de dados `lms` existe. Se quiseres uma base limpa, cria-a antes de iniciar. Usa dados fictícios.
2. Abre o projeto no VS Code. No primeiro terminal, executa:

   ```powershell
   cd api
   npm install
   Copy-Item .env.example .env
   ```

3. Edita o ficheiro `api/.env`: troca `ALTERAR_AQUI` pela tua palavra-passe PostgreSQL e confirma o nome da base de dados. Nunca publiques o .env.
4. Ainda no terminal da API:

   ```powershell
   npm run seed
   npm start
   ```

   O seed é opcional se já tiveres cursos; cria três cursos fictícios para testar. O servidor usa Sequelize para criar tabelas em falta. A API fica em http://localhost:3000.
5. Abre um segundo terminal na pasta raiz do projeto:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

6. Abre http://localhost:5173. Clica em **Explorar cursos** e testa a pesquisa e os detalhes.

O frontend usa por omissão `http://localhost:3000`. Se necessário, cria `frontend/.env` a partir de `.env.example` e altera `VITE_API_URL`. O CORS no backend aceita a origem de desenvolvimento `http://localhost:5173`.

## Teste manual antes da demonstração

- Ver a página inicial e clicar para abrir a FAQ.
- Abrir http://localhost:3000/courses e verificar que devolve JSON.
- Abrir catálogo React, pesquisar e clicar em Ver detalhes; confirmar módulos e aulas.
- Pesquisar um título inexistente para verificar mensagem de vazio.
- Parar a API e atualizar o catálogo para verificar a mensagem de erro; voltar a iniciar a API.
- No terminal do frontend, executar `npm run build` para verificar a compilação.
- Testar o teclado e uma janela estreita.

## Git

Não adicionar `.env`, `node_modules` nem `dist`. A raiz do repositório deverá conter `api/`, `frontend/`, `README.md`, `REGISTO_IA.md` e `.gitignore`.

O hash a indicar na P2 é o commit efetivamente demonstrado, não um hash inventado.

## Verificações efetuadas neste pacote

- `npm run build` (frontend): compilação concluída.
- `npm test` (API): teste HTTP das rotas GET com modelos simulados, incluindo respostas de sucesso, vazio, 404 e 500. Não substitui o teste com PostgreSQL.
- Ainda não foi efetuada uma execução completa com PostgreSQL nem uma auditoria Lighthouse. Faz o teste manual no teu computador antes da apresentação.
