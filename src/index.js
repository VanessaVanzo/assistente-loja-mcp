
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  buscarProdutosService,
  buscarProdutoPorIdService
} from "./services/produtoService.js";
import { z } from "zod";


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
    const produtos = await buscarProdutosService();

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
    const produto = await buscarProdutoPorIdService(id);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(produto),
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
  async (uri) => {
    const produtos = await buscarProdutosService();

    return {
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify(produtos),
        },
      ],
    };
  }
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
