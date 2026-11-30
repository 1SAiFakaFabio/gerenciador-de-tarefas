# Organiza · Gerenciador de Tarefas

Sistema administrativo para gerenciar **usuários, projetos e tarefas**, desenvolvido como Projeto Final de Desenvolvimento de Aplicação Web.

- **Repositório:** _(adicionar o link do GitHub)_
- **Aplicação no Render:** _(adicionar o link)_
- **Integrantes:** _(adicionar os nomes)_

## Tecnologias

Node.js · Express · MongoDB · Mongoose · EJS · Bootstrap 5

## Funcionalidades

- Dashboard com totais, próximos prazos, tarefas por status e projetos recentes
- Cadastro, listagem, visualização, edição e exclusão das três entidades
- Pesquisa por texto (ignora maiúsculas e acentos) e filtros por lista
- Validação dos formulários no navegador e no servidor
- Layout responsivo com barra de navegação e menu lateral

## Entidades

| Entidade | Atributos | Pesquisa e filtros |
| --- | --- | --- |
| Usuário | nome*, e-mail* (único), cargo, perfil, situação | nome, e-mail, cargo, perfil, situação |
| Projeto | nome*, descrição, responsável, status, início, término | nome, descrição, responsável, status |
| Tarefa | título*, descrição, projeto, responsável, prioridade, status, prazo | título, descrição, projeto, responsável, status, prioridade |

\* campo obrigatório. As entidades são independentes: "projeto" e "responsável" são campos de texto.

## Estrutura de pastas

```
├── public/            CSS e JavaScript do navegador
├── scripts/seed.js    Dados de exemplo
└── src/
    ├── config/        Conexão com o MongoDB
    ├── controllers/   Regras de cada página
    ├── models/        Schemas do Mongoose
    ├── routes/        Rotas
    ├── utils/         Filtros e formatação
    ├── views/         Páginas EJS e componentes compartilhados
    ├── app.js         Configuração do Express
    └── server.js      Inicialização
```

## Rotas

Valem para `/usuarios`, `/projetos` e `/tarefas`. A raiz `/` é o Dashboard.

| Método | Rota | Ação |
| --- | --- | --- |
| GET | `/entidade` | Listar e pesquisar |
| GET | `/entidade/novo` | Formulário de cadastro |
| POST | `/entidade` | Cadastrar |
| GET | `/entidade/:id` | Visualizar |
| GET | `/entidade/:id/editar` | Formulário de edição |
| PUT | `/entidade/:id` | Atualizar |
| DELETE | `/entidade/:id` | Excluir |

## Como executar no computador

Requisitos: Node.js 20.19 ou superior e um MongoDB (instalado no computador ou no MongoDB Atlas).

```bash
npm install
cp .env.example .env     # no Prompt do Windows: copy .env.example .env
# edite o .env com o endereço do seu MongoDB
npm run seed             # opcional: insere dados de exemplo
npm start
```

Acesse <http://localhost:3000>.

## Banco de dados no MongoDB Atlas

1. Crie uma conta e um cluster gratuito, escolhendo a **AWS** como provedor.
2. Crie um usuário do banco com senha.
3. Em **Network Access**, libere o seu IP (para rodar no computador) e os IPs de saída do Render (passo 4 da próxima seção).
4. Em **Connect → Drivers**, copie a string de conexão, troque a senha e acrescente o nome do banco antes do `?`:
   `...mongodb.net/gerenciador_tarefas?retryWrites=true&w=majority`

Se a senha tiver caracteres como `@`, `#` ou `/`, use a versão codificada (`%40`, `%23`, `%2F`).

## Publicação no Render

1. Envie o projeto para um repositório público no GitHub.
2. No Render, escolha **New → Web Service** e conecte o repositório.
3. Configure:
   - Language: **Node**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: **Free**
   - Variável de ambiente: `MONGODB_URI` com a string do Atlas
4. No serviço, abra **Connect → Outbound**, copie as faixas de IP e adicione-as no **Network Access** do Atlas.
5. Se o primeiro deploy tiver falhado por causa da conexão, use **Manual Deploy**.

No plano gratuito, o serviço é suspenso após 15 minutos sem acesso e leva cerca de um minuto para voltar. Abra o link antes de uma apresentação.

> Nunca envie o arquivo `.env` para o GitHub. O sistema não tem login: não cadastre dados pessoais reais na versão publicada.

## Testes antes da entrega

Repita para Usuários, Projetos e Tarefas, localmente e no Render:

- [ ] Cadastrar um registro
- [ ] Encontrá-lo pela pesquisa e pelos filtros
- [ ] Visualizar os detalhes
- [ ] Editar e conferir a alteração após recarregar a página
- [ ] Excluir (e testar o botão Cancelar da confirmação)
- [ ] Tentar salvar com campo obrigatório vazio
- [ ] Tentar cadastrar um e-mail repetido
- [ ] Conferir as telas no celular
