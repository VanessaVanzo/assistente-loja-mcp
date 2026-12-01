
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Produtos fictícios da loja
const produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 },
];

// Criamos o servidor MCP
const server = new McpServer({
  name: "assistente-loja",
  version: "1.0.0",
});

// Registramos uma Tool
server.registerTool(
  "buscar_produtos",
  {
    description: "Busca os produtos disponíveis na loja",
    inputSchema: {},
  },
  async () => {
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(produtos),
        },
      ],
    };
  }
);

server.registerTool(
  "buscar_produto_por_id",
  {
    description: "Busca um produto pelo seu ID",
    inputSchema: {
      id: z.number().describe("ID do produto"),
    },
  },
  async ({ id }) => {
    const produto = produtos.find(p => p.id === id);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(produto ?? null),
        },
      ],
    };
  }
);

server.registerResource(
  "catalogo-produtos",
  "loja://produtos/catalogo",
  {
    title: "Catálogo de produtos",
    description: "Lista completa dos produtos disponíveis na loja",
    mimeType: "application/json",
  },
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "application/json",
        text: JSON.stringify(produtos),
      },
    ],
  })
);

server.registerPrompt(
  "consultor-de-produtos",
  {
    title: "Consultor de produtos",
    description: "Orienta a IA a recomendar produtos da loja",
    argsSchema: {
      necessidade: z.string().describe("O que o cliente está procurando"),
    },
  },
  ({ necessidade }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Você é um consultor de vendas da loja.

          Ajude o cliente a encontrar o produto mais adequado.

          Necessidade do cliente: ${necessidade}

          Apresente uma recomendação clara e explique o motivo.`,
        },
      },
    ],
  })
);

// Conectamos o servidor ao transporte
const transport = new StdioServerTransport();
await server.connect(transport);
