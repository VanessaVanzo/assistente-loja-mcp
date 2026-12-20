
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { criarGrafo } from "./grafo.js";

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

// Criamos o grafo passando a conexão MCP
const grafo = criarGrafo(client);

// Mantemos o programa recebendo perguntas
while (true) {
  const pergunta = await rl.question("Você: ");

  if (pergunta.toLowerCase() === "sair") {
    break;
  }

  // Executamos o grafo
  const resultado = await grafo.invoke({
    messages: [
      {
        role: "user",
        content: pergunta
      }
    ]
  });

  // Recuperamos a resposta final
  const respostaFinal = resultado.messages.at(-1);

  console.log("Resposta da IA:");
  console.log(respostaFinal.content);
}

rl.close();
await client.close();
