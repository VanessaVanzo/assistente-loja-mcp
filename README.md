# Assistente de Loja com MCP e OpenRouter

Projeto desenvolvido com **Node.js** para estudar e aplicar o protocolo **MCP (Model Context Protocol)** na integração entre aplicações de inteligência artificial e ferramentas externas.

A aplicação utiliza o LangChain e o OpenRouter para conectar um modelo de IA a um servidor MCP, permitindo consultar produtos de uma loja por meio de ferramentas disponibilizadas pelo servidor.

## Tecnologias utilizadas

- Node.js
- JavaScript
- Model Context Protocol (MCP)
- LangChain
- OpenRouter
- Zod
- Dotenv

## Funcionalidades implementadas

- Criação de um servidor MCP.
- Comunicação entre cliente e servidor utilizando transporte STDIO.
- Registro e execução de Tools.
- Disponibilização de Resources.
- Criação de Prompts reutilizáveis.
- Validação de parâmetros utilizando Zod.
- Integração com modelo de IA através do OpenRouter.
- Tool Calling para permitir que a IA identifique e execute ferramentas.
- Busca de todos os produtos disponíveis.
- Busca de produtos por ID.
- Tratamento de produtos não encontrados.

## Arquitetura do projeto

O projeto utiliza uma separação de responsabilidades entre cliente, servidor e serviços.

- **cliente.js:** recebe as perguntas do usuário, conecta ao servidor MCP e disponibiliza as ferramentas para o modelo de IA.
- **index.js:** configura o servidor MCP e registra Tools, Resources e Prompts.
- **produtoService.js:** centraliza as operações relacionadas aos produtos.
- **produtos.js:** contém os dados e as funções de consulta dos produtos.
- **iaService.js:** configura a conexão com o modelo de IA através do OpenRouter.

## Estrutura do projeto

```text
assistente-loja-mcp/
├── src/
│   ├── services/
│   │   └── produtoService.js
│   ├── testes/
│   │   ├── testarOpenRouter.js
│   │   └── testarToolCalling.js
│   ├── cliente.js
│   ├── index.js
│   ├── iaService.js
│   └── produtos.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Configuração do projeto

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar a chave do OpenRouter

Crie um arquivo `.env` na raiz do projeto:

```env
OPENROUTER_API_KEY=sua_chave_aqui
```

A chave pode ser obtida em:

https://openrouter.ai/

**Importante:** não compartilhe sua chave de API nem envie o arquivo `.env` para o GitHub.

### 3. Executar a aplicação

Na raiz do projeto, execute:

```bash
node src/cliente.js
```

O cliente realizará a conexão com o servidor MCP utilizando o transporte STDIO.

## Exemplos de utilização

O usuário pode interagir com a aplicação por meio de perguntas em linguagem natural:

**Listar produtos:**
```text
Quais produtos estão disponíveis?
```

**Buscar produto por ID:**
```text
Qual é o produto de ID 2?
```

**Consultar produto inexistente:**
```text
Qual é o produto de ID 99?
```

A IA interpreta a solicitação, identifica a ferramenta adequada, executa a consulta através do servidor MCP e apresenta o resultado em linguagem natural.

## Objetivo educacional

Projeto desenvolvido como prática de estudos sobre o Model Context Protocol (MCP), explorando a integração entre modelos de inteligência artificial, ferramentas externas e aplicações Node.js.

O objetivo é compreender como o MCP permite que modelos de IA acessem funcionalidades e dados de sistemas externos de maneira estruturada.

---

Desenvolvido por **Vanessa Vanzo**.