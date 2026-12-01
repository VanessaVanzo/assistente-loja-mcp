
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const transport = new StdioClientTransport({
  command: "node",
  args: ["src/index.js"]
});

const client = new Client({
  name: "assistente-loja-cliente",
  version: "1.0.0"
});

await client.connect(transport);

const resultado = await client.listTools();

console.log("Ferramentas disponíveis:");
console.log(resultado.tools);

const resultadoProdutos = await client.callTool({
  name: "buscar_produtos",
  arguments: {}
});

console.log("Produtos encontrados:");
console.log(resultadoProdutos);

console.log("Cliente conectado ao servidor MCP!");
