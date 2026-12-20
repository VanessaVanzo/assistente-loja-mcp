import test from "node:test";
import assert from "node:assert/strict";

import { validarProduto } from "../domain/produto.js";

test("deve aceitar um produto válido", () => {
    const produto = {
        id: 1,
        nome: "Notebook",
        preco: 3500
    };

    assert.strictEqual(validarProduto(produto), true);
});

test("deve rejeitar produto sem ID válido", () => {
    const produto = {
        id: "abc",
        nome: "Notebook",
        preco: 3500
    };

    assert.throws(
        () => validarProduto(produto),
        {
            message: "O produto deve possuir um ID válido."
        }
    );
});

test("deve rejeitar produto com nome inválido", () => {
    const produto = {
        id: 1,
        nome: 123,
        preco: 3500
    };

    assert.throws(
        () => validarProduto(produto),
        {
            message: "O produto deve possuir um nome válido."
        }
    );
});

test("deve rejeitar produto com preço negativo", () => {
    const produto = {
        id: 1,
        nome: "Notebook",
        preco: -100
    };

    assert.throws(
        () => validarProduto(produto),
        {
            message: "O produto deve possuir um preço válido."
        }
    );
});

test("deve rejeitar produto com preço não numérico", () => {
    const produto = {
        id: 1,
        nome: "Notebook",
        preco: "3500"
    };

    assert.throws(
        () => validarProduto(produto),
        {
            message: "O produto deve possuir um preço válido."
        }
    );
});