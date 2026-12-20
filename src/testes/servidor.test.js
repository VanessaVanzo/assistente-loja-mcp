import test from "node:test";
import assert from "node:assert/strict";

import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

test("deve conectar ao servidor e listar suas ferramentas", async () => {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"],
  });

  const client = new Client({
    name: "teste-integracao",
    version: "1.0.0",
  });

  try {
    await client.connect(transport);

    const resultado = await client.listTools();

    assert.ok(
      resultado.tools.some(tool => tool.name === "excluir_produto"),
      "A Tool excluir_produto deveria estar registrada"
    );
  } finally {
    await client.close();
  }
});

test("deve buscar um produto pelo ID através do MCP", async () => {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"],
  });

  const client = new Client({
    name: "teste-integracao",
    version: "1.0.0",
  });

  try {
    await client.connect(transport);

    const resultado = await client.callTool({
      name: "buscar_produto_por_id",
      arguments: { id: 2 },
    });

    const produto = JSON.parse(resultado.content[0].text);

    assert.deepStrictEqual(produto, {
      id: 2,
      nome: "Mouse",
      preco: 80,
    });
  } finally {
    await client.close();
  }
});

test("deve retornar null quando o produto não existir através do MCP", async () => {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"],
  });

  const client = new Client({
    name: "teste-integracao",
    version: "1.0.0",
  });

  try {
    await client.connect(transport);

    const resultado = await client.callTool({
      name: "buscar_produto_por_id",
      arguments: { id: 99 },
    });

    const produto = JSON.parse(resultado.content[0].text);

    assert.strictEqual(produto, null);
  } finally {
    await client.close();
  }
});

test("deve criar um produto através do MCP", async () => {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"],
  });

  const client = new Client({
    name: "teste-integracao",
    version: "1.0.0",
  });

  try {
    await client.connect(transport);

    const resultado = await client.callTool({
      name: "criar_produto",
      arguments: {
        nome: "Webcam",
        preco: 250,
      },
    });

    const produto = JSON.parse(resultado.content[0].text);

    assert.strictEqual(typeof produto.id, "number");
    assert.ok(produto.id > 0);
    assert.strictEqual(produto.nome, "Webcam");
    assert.strictEqual(produto.preco, 250);
  } finally {
    await client.close();
  }
});

test("deve excluir um produto através do MCP", async () => {
  const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"],
  });

  const client = new Client({
    name: "teste-integracao",
    version: "1.0.0",
  });

  try {
    await client.connect(transport);

    const resultado = await client.callTool({
      name: "excluir_produto",
      arguments: { id: 2 },
    });

    const produtoExcluido = JSON.parse(resultado.content[0].text);

    assert.strictEqual(
      produtoExcluido.produto.id,
      2
    );

    assert.strictEqual(
      produtoExcluido.produto.nome,
      "Mouse"
    );

    assert.strictEqual(
      produtoExcluido.mensagem,
      "Produto excluído com sucesso"
    );
  } finally {
    await client.close();
  }
});