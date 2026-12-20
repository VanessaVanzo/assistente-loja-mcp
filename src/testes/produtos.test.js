
import test from "node:test";
import assert from "node:assert/strict";

import {
  buscarProdutosService,
  buscarProdutoPorIdService,
  consultarProdutosService,
  criarProdutoService,
  excluirProdutoService
} from "../services/produtoService.js";

test("deve retornar todos os produtos da API", async (t) => {
  const produtosEsperados = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 }
  ];

  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    status: 200,
    json: async () => produtosEsperados
  }));

  const resultado = await buscarProdutosService();

  assert.deepStrictEqual(resultado, produtosEsperados);
});

test("deve encontrar um produto pelo ID", async (t) => {
  const produtoEsperado = {
    id: 2,
    nome: "Mouse",
    preco: 80
  };

  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    status: 200,
    json: async () => produtoEsperado
  }));

  const resultado = await buscarProdutoPorIdService(2);

  assert.deepStrictEqual(resultado, produtoEsperado);
});

test("deve retornar null quando o produto não existir", async (t) => {
  t.mock.method(globalThis, "fetch", async () => ({
    ok: false,
    status: 404,
    json: async () => ({
      mensagem: "Produto não encontrado"
    })
  }));

  const resultado = await buscarProdutoPorIdService(99);

  assert.strictEqual(resultado, null);
});

test("deve retornar produtos com preço maior que 100", async (t) => {
  const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 }
  ];

  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    status: 200,
    json: async () => produtos
  }));

  const resultado = await consultarProdutosService({
    campo: "preco",
    operador: "maior_que",
    valor: 100
  });

  assert.deepStrictEqual(resultado, [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 3, nome: "Teclado", preco: 150 }
  ]);
});

test("deve retornar produtos com preço menor que 200", async (t) => {
  const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 }
  ];

  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    status: 200,
    json: async () => produtos
  }));

  const resultado = await consultarProdutosService({
    campo: "preco",
    operador: "menor_que",
    valor: 200
  });

  assert.deepStrictEqual(resultado, [
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 }
  ]);
});

test("deve encontrar produto pelo nome", async (t) => {
  const produtos = [
    { id: 1, nome: "Notebook", preco: 3500 },
    { id: 2, nome: "Mouse", preco: 80 },
    { id: 3, nome: "Teclado", preco: 150 }
  ];

  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    status: 200,
    json: async () => produtos
  }));

  const resultado = await consultarProdutosService({
    campo: "nome",
    operador: "igual",
    valor: "Mouse"
  });

  assert.deepStrictEqual(resultado, [
    { id: 2, nome: "Mouse", preco: 80 }
  ]);
});

test("deve rejeitar campo não permitido", async () => {
  await assert.rejects(
    consultarProdutosService({
      campo: "senha",
      operador: "igual",
      valor: "123"
    }),
    {
      message: "Campo não permitido: senha"
    }
  );
});

test("deve rejeitar operador não permitido", async () => {
  await assert.rejects(
    consultarProdutosService({
      campo: "preco",
      operador: "executar_codigo",
      valor: 100
    }),
    {
      message: "Operador não permitido: executar_codigo"
    }
  );
});

test("deve rejeitar preço que não seja numérico", async () => {
  await assert.rejects(
    consultarProdutosService({
      campo: "preco",
      operador: "maior_que",
      valor: "cem"
    }),
    {
      message: "O valor para preço deve ser um número válido."
    }
  );
});

test("deve rejeitar produtos inválidos recebidos da API", async (t) => {
    const produtosInvalidos = [
        { id: 1, nome: "Notebook", preco: 3500 },
        { id: 2, nome: 123, preco: 80 }
    ];

    t.mock.method(globalThis, "fetch", async () => ({
        ok: true,
        status: 200,
        json: async () => produtosInvalidos
    }));

    await assert.rejects(
        buscarProdutosService(),
        {
            message: "O produto deve possuir um nome válido."
        }
    );
});

test("deve rejeitar produto inválido recebido da API na busca por ID", async (t) => {
    const produtoInvalido = {
        id: 2,
        nome: 123,
        preco: 80
    };

    t.mock.method(globalThis, "fetch", async () => ({
        ok: true,
        status: 200,
        json: async () => produtoInvalido
    }));

    await assert.rejects(
        buscarProdutoPorIdService(2),
        {
            message: "O produto deve possuir um nome válido."
        }
    );
});
test("deve criar um novo produto", async (t) => {
    const novoProduto = {
        nome: "Monitor",
        preco: 900
    };

    const produtoCriado = {
        id: 4,
        ...novoProduto
    };

    t.mock.method(globalThis, "fetch", async (url, options) => {
        assert.strictEqual(options.method, "POST");

        assert.deepStrictEqual(
            JSON.parse(options.body),
            novoProduto
        );

        return {
            ok: true,
            status: 201,
            json: async () => produtoCriado
        };
    });

    const resultado = await criarProdutoService(novoProduto);

    assert.deepStrictEqual(resultado, produtoCriado);
});

test("deve rejeitar novo produto inválido", async () => {
    const novoProduto = {
        nome: "Monitor",
        preco: "novecentos"
    };

    await assert.rejects(
        criarProdutoService(novoProduto),
        {
            message: "O produto deve possuir um preço válido."
        }
    );
});

test("deve excluir um produto", async (t) => {
    const produtoExcluido = {
        mensagem: "Produto excluído com sucesso",
        produto: { id: 2, nome: "Mouse", preco: 80 }
    };

    t.mock.method(globalThis, "fetch", async (url, options) => {
        assert.strictEqual(options.method, "DELETE");

        return {
            ok: true,
            status: 200,
            json: async () => produtoExcluido
        };
    });

    const resultado = await excluirProdutoService(2);

    assert.deepStrictEqual(resultado, produtoExcluido);
});