
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { modelo } from "./iaService.js";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({
  input,
  output
});

// Criamos o transporte para conectar ao servidor MCP
const transport = new StdioClientTransport({
  command: "node",
  args: ["src/index.js"]
});

// Criamos o cliente MCP
const client = new Client({
  name: "assistente-loja-cliente",
  version: "1.0.0"
});

// Conectamos ao servidor
await client.connect(transport);

// Listamos as ferramentas disponíveis
await client.listTools();

// console.log("Ferramentas disponíveis:");
// console.log(resultado.tools);

// Criamos uma ferramenta LangChain que utiliza a Tool MCP
const ferramentaBuscarProdutos = tool(
  async () => {
    const resultado = await client.callTool({
      name: "buscar_produtos",
      arguments: {}
    });

    return resultado.content[0].text;
  },
  {
    name: "buscar_produtos",
    description: "Busca todos os produtos disponíveis na loja.",
    schema: z.object({})
  }
);

const ferramentaBuscarProdutoPorId = tool(
  async ({ id }) => {
    const resultado = await client.callTool({
      name: "buscar_produto_por_id",
      arguments: { id }
    });

    return resultado.content[0].text;
  },
  {
    name: "buscar_produto_por_id",
    description: "Busca um produto específico pelo seu ID.",
    schema: z.object({
      id: z.number()
    })
  }
);

// Disponibilizamos a ferramenta para o modelo de IA
const modeloComFerramentas = modelo.bindTools([
  ferramentaBuscarProdutos,
  ferramentaBuscarProdutoPorId
]);

while (true) {
  const pergunta = await rl.question("Você: ");

  if (pergunta.toLowerCase() === "sair") {
    break;
  }


  const resposta = await modeloComFerramentas.invoke(pergunta);

  if (!resposta.tool_calls.length) {
    console.log("IA:", resposta.content);
    continue;
  }

  //console.log("resposta IA:", resposta);

  const chamada = resposta.tool_calls[0];

  const ferramentas = {
    buscar_produtos: ferramentaBuscarProdutos,
    buscar_produto_por_id: ferramentaBuscarProdutoPorId
  };

  if (!ferramentas[chamada.name]) {
    console.log("Ferramenta não encontrada:", chamada.name);
    continue;
  }

  const resultadoFerramenta = await ferramentas[chamada.name].invoke(
    chamada.args
  );

  console.log("Resultado da ferramenta MCP:");
  console.log(resultadoFerramenta);

  const respostaFinal = await modelo.invoke([
    {
      role: "user",
      content: pergunta
    },
    resposta,
    {
      role: "tool",
      tool_call_id: chamada.id,
      content: resultadoFerramenta
    }
  ]);

  console.log("Resposta final da IA:");
  console.log(respostaFinal.content);

}

rl.close();
await client.close();