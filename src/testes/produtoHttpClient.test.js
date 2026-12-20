import test from "node:test";
import assert from "node:assert/strict";

import { ProdutoHttpClient } from "../infrastructure/produtoHttpClient.js";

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

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    const resultado = await httpClient.buscarProdutos();

    assert.deepStrictEqual(resultado, produtosEsperados);
});

test("deve lançar erro quando a API retornar falha", async (t) => {
    t.mock.method(globalThis, "fetch", async () => ({
        ok: false,
        status: 500
    }));

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    await assert.rejects(
        httpClient.buscarProdutos(),
        {
            message: "Erro ao buscar produtos: 500"
        }
    );
});

test("deve retornar um produto pelo ID", async (t) => {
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

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    const resultado = await httpClient.buscarProdutoPorId(2);

    assert.deepStrictEqual(resultado, produtoEsperado);
});

test("deve retornar null quando o produto não existir", async (t) => {
    t.mock.method(globalThis, "fetch", async () => ({
        ok: false,
        status: 404
    }));

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    const resultado = await httpClient.buscarProdutoPorId(99);

    assert.strictEqual(resultado, null);
});

test("deve criar um produto na API", async (t) => {
    const novoProduto = {
        nome: "Monitor",
        preco: 900
    };

    const produtoCriado = {
        id: 4,
        ...novoProduto
    };

    t.mock.method(globalThis, "fetch", async (url, options) => {
        assert.strictEqual(url, "http://localhost:3000/produtos");
        assert.strictEqual(options.method, "POST");

        assert.deepStrictEqual(
            JSON.parse(options.body),
            novoProduto
        );

        assert.strictEqual(
            options.headers["Content-Type"],
            "application/json"
        );

        return {
            ok: true,
            status: 201,
            json: async () => produtoCriado
        };
    });

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    const resultado = await httpClient.criarProduto(novoProduto);

    assert.deepStrictEqual(resultado, produtoCriado);
});

test("deve excluir um produto na API", async (t) => {
    const produtoExcluido = {
        mensagem: "Produto excluído com sucesso",
        produto: { id: 2, nome: "Mouse", preco: 80 }
    };

    t.mock.method(globalThis, "fetch", async (url, options) => {
        assert.strictEqual(
            url,
            "http://localhost:3000/produtos/2"
        );

        assert.strictEqual(options.method, "DELETE");

        return {
            ok: true,
            status: 200,
            json: async () => produtoExcluido
        };
    });

    const httpClient = new ProdutoHttpClient(
        "http://localhost:3000/produtos"
    );

    const resultado = await httpClient.excluirProduto(2);

    assert.deepStrictEqual(resultado, produtoExcluido);
});