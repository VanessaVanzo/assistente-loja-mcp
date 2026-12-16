import test from "node:test";
import assert from "node:assert/strict";
import { buscarProdutos, buscarProdutoPorId } from "../produtos.js";

test("deve encontrar um produto pelo ID", () => {
  const resultado = buscarProdutoPorId(2);

  assert.deepStrictEqual(resultado, {
    id: 2,
    nome: "Mouse",
    preco: 80,
  });
});

test("deve retornar null quando o produto não existir", () => {
  const resultado = buscarProdutoPorId(99);

  assert.strictEqual(resultado, null);
});

test("deve retornar todos os produtos cadastrados", () => {
  const resultado = buscarProdutos();

  assert.strictEqual(resultado.length, 3);
});