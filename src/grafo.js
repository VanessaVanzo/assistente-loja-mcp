
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { modelo } from "./iaService.js";

import {
  StateGraph,
  StateSchema,
  MessagesValue,
  START,
  END
} from "@langchain/langgraph";

import { ToolNode } from "@langchain/langgraph/prebuilt";

// Definimos o estado do nosso agente
const Estado = new StateSchema({
  messages: MessagesValue
});

// Criamos uma função para construir o grafo
export function criarGrafo(client) {

  // Ferramenta para buscar todos os produtos
  const ferramentaBuscarProdutos = tool(
    async () => {
      console.log("Executando MCP: buscar_produtos");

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

  // Ferramenta para buscar produto por ID
  const ferramentaBuscarProdutoPorId = tool(
    async ({ id }) => {
      console.log("Executando MCP: buscar_produto_por_id");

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

  // Ferramenta para consultar produtos com filtros
  const ferramentaConsultarProdutos = tool(
    async ({ campo, operador, valor }) => {
      console.log("Executando MCP: consultar_produtos");

      const resultado = await client.callTool({
        name: "consultar_produtos",
        arguments: {
          campo,
          operador,
          valor
        }
      });

      return resultado.content[0].text;
    },
    {
      name: "consultar_produtos",
      description: "Consulta produtos por nome ou preço.",
      schema: z.object({
        campo: z.enum(["nome", "preco"]),
        operador: z.enum(["igual", "maior_que", "menor_que"]),
        valor: z.union([z.string(), z.number()])
      })
    }
  );

  // Ferramenta para criar um novo produto
  const ferramentaCriarProduto = tool(
    async ({ nome, preco }) => {
      console.log("Executando MCP: criar_produto");

      const resultado = await client.callTool({
        name: "criar_produto",
        arguments: {
          nome,
          preco
        }
      });

      return resultado.content[0].text;
    },
    {
      name: "criar_produto",
      description: "Cria um novo produto na loja informando seu nome e preço.",
      schema: z.object({
        nome: z.string(),
        preco: z.number()
      })
    }
  );

  // Ferramenta para excluir um produto
  const ferramentaExcluirProduto = tool(
    async ({ id }) => {
      console.log("Executando MCP: excluir_produto");

      const resultado = await client.callTool({
        name: "excluir_produto",
        arguments: { id }
      });

      return resultado.content[0].text;
    },
    {
      name: "excluir_produto",
      description: "Exclui um produto da loja pelo seu ID.",
      schema: z.object({
        id: z.number()
      })
    }
  );

  const ferramentasMCP = [
    ferramentaBuscarProdutos,
    ferramentaBuscarProdutoPorId,
    ferramentaConsultarProdutos,
    ferramentaCriarProduto,
    ferramentaExcluirProduto

  ];

  // Disponibilizamos as ferramentas para o modelo
  const modeloComFerramentas = modelo.bindTools(ferramentasMCP);

  // Node responsável por chamar o modelo de IA
  const agente = async (state) => {
    const resposta = await modeloComFerramentas.invoke(
      state.messages
    );

    console.log(
      "Ferramentas solicitadas pela IA:",
      resposta.tool_calls?.map(chamada => chamada.name) ?? []
    );

    return {
      messages: [resposta]
    };
  };

  // Node responsável por executar as ferramentas
  const executarFerramentas = new ToolNode(ferramentasMCP);

  // Decide o próximo caminho do grafo
  const decidirProximoPasso = (state) => {
    const ultimaMensagem = state.messages.at(-1);

    if (ultimaMensagem?.tool_calls?.length) {
      return "executarFerramentas";
    }

    return END;
  };

  // Construímos e compilamos o grafo
  return new StateGraph(Estado)
    .addNode("agente", agente)
    .addNode("executarFerramentas", executarFerramentas)
    .addEdge(START, "agente")
    .addConditionalEdges(
      "agente",
      decidirProximoPasso,
      ["executarFerramentas", END]
    )
    .addEdge("executarFerramentas", "agente")
    .compile();
}
