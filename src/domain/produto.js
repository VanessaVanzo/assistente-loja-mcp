export function validarNovoProduto(produto) {
    if (!produto.nome || typeof produto.nome !== "string") {
        throw new Error("O produto deve possuir um nome válido.");
    }

    if (typeof produto.preco !== "number" || produto.preco < 0) {
        throw new Error("O produto deve possuir um preço válido.");
    }

    return true;
}

export function validarProduto(produto) {
    if (!produto.id || typeof produto.id !== "number") {
        throw new Error("O produto deve possuir um ID válido.");
    }

    validarNovoProduto(produto);

    return true;
}