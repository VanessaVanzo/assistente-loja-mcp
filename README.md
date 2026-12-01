# Assistente de Loja com MCP e OpenRouter

Projeto desenvolvido com **Node.js** para estudar e aplicar o protocolo **MCP (Model Context Protocol)** na integração entre aplicações de inteligência artificial e ferramentas externas.

A aplicação utiliza o OpenRouter para conectar um modelo de IA ao servidor MCP, permitindo consultar produtos e utilizar ferramentas disponibilizadas pelo servidor.

## Tecnologias utilizadas

- Node.js
- JavaScript
- Model Context Protocol (MCP)
- OpenRouter
- Zod

## Funcionalidades implementadas

- Criação de um servidor MCP.
- Comunicação entre cliente e servidor utilizando transporte Stdio.
- Registro e execução de Tools.
- Disponibilização de Resources.
- Criação de Prompts reutilizáveis.
- Integração com modelo de IA através do OpenRouter.
- Tool Calling para permitir que a IA solicite a execução de ferramentas.

## Estrutura do projeto

```text
assistente-loja-mcp/
├── src/
│   ├── testes/
│   │   ├── testarOpenRouter.js
│   │   └── testarToolCalling.js
│   ├── cliente.js
│   └── index.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Objetivo

Projeto de estudo desenvolvido para compreender o funcionamento do MCP e sua aplicação prática na integração de modelos de inteligência artificial com sistemas externos.