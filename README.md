# Assistente Loja MCP

Servidor MCP desenvolvido em Node.js para permitir que aplicações com Inteligência Artificial consultem e gerenciem produtos de uma loja por meio do Model Context Protocol (MCP).

O projeto utiliza ferramentas MCP, LangChain, OpenRouter e uma API REST legada para executar operações sobre os produtos.

## Funcionalidades

O servidor MCP disponibiliza cinco ferramentas:

- **buscar_produtos:** lista os produtos cadastrados.
- **buscar_produto_por_id:** busca um produto pelo ID.
- **consultar_produtos:** consulta produtos por nome ou preço, utilizando filtros.
- **criar_produto:** cadastra um novo produto.
- **excluir_produto:** remove um produto pelo ID.

Também disponibiliza:

- **Resource:** catálogo de produtos em `loja://produtos/catalogo`.
- **Prompt:** consultor de produtos, que orienta a IA na recomendação de produtos.
- **Validação de dados:** utilização de Zod e regras de negócio.
- **Controle de chamadas:** limitação de requisições às ferramentas MCP.
- **Autenticação:** comunicação com a API REST utilizando token de serviço.

## Tecnologias utilizadas

- Node.js
- JavaScript (ES Modules)
- Model Context Protocol (MCP)
- LangChain
- OpenRouter
- Zod
- Express
- JWT
- Docker
- Verdaccio

## Arquitetura

O projeto utiliza uma arquitetura em camadas:

```text
Usuário
   |
Aplicação + IA (LLM)
   |
MCP Client
   |
MCP Server (STDIO)
   |
Tools / Resources / Prompts
   |
Services
   |
Domain
   |
HTTP Client
   |
API REST legada
   |
Banco de dados
```

O LLM interpreta a solicitação do usuário e seleciona a ferramenta MCP adequada. O servidor MCP executa a operação por meio dos Services, que aplicam as regras de negócio e utilizam o cliente HTTP para acessar a API REST.

## Estrutura do projeto

```text
assistente-loja-mcp/
├── api-legada/
│   ├── middlewares/
│   ├── routes/
│   └── server.js
├── src/
│   ├── domain/
│   │   └── produto.js
│   ├── infrastructure/
│   │   └── produtoHttpClient.js
│   ├── middlewares/
│   │   └── rateLimiter.js
│   ├── services/
│   │   └── produtoService.js
│   ├── testes/
│   │   ├── produto.test.js
│   │   ├── produtoHttpClient.test.js
│   │   ├── produtos.test.js
│   │   ├── servidor.test.js
│   │   └── ...
│   ├── cliente.js
│   ├── grafo.js
│   ├── iaService.js
│   └── index.js
├── .env
├── .npmignore
├── .gitignore
├── package.json
└── package-lock.json
```

## Configuração

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
SERVICE_TOKEN=seu_token_de_servico
OPENROUTER_API_KEY=sua_chave_openrouter
```

O `SERVICE_TOKEN` deve corresponder ao token configurado na API REST legada.

A chave `OPENROUTER_API_KEY` é utilizada pela aplicação cliente que integra o modelo de linguagem.

**Importante:** nunca compartilhe ou publique o arquivo `.env`.

### 3. Iniciar a API REST legada

Em um terminal:

```bash
cd api-legada
npm install
npm start
```

A API REST ficará disponível em:

```text
http://localhost:3000/produtos
```

### 4. Executar o cliente MCP

Com a API REST em execução, abra outro terminal na raiz do projeto:

```bash
node src/cliente.js
```

O cliente utiliza o modelo de linguagem para interpretar as solicitações e acionar as ferramentas MCP disponíveis.

## Publicação

O servidor MCP utiliza o transporte STDIO e pode ser empacotado como um pacote NPM.

O projeto foi preparado para publicação em um registry NPM, incluindo a configuração do executável e do `.npmignore`.

A publicação pode ser realizada em um registry privado, como Verdaccio, ou em um registry público, como o NPM Registry.

## Testes

Para executar os testes automatizados:

```bash
npm test
```

Os testes verificam as ferramentas MCP, os Services e a comunicação com a API REST.

## Autora

Desenvolvido por Vanessa Vanzo.