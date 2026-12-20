
import { ProdutoHttpClient } from "../infrastructure/produtoHttpClient.js";
import { validarProduto,validarNovoProduto } from "../domain/produto.js";

const API_URL = "http://localhost:3000/produtos";

// Criamos o cliente HTTP
const produtoHttpClient = new ProdutoHttpClient(API_URL);

const CAMPOS_PERMITIDOS = ["nome", "preco"];

const OPERADORES_PERMITIDOS = [
    "igual",
    "maior_que",
    "menor_que"
];

// Busca todos os produtos
export async function buscarProdutosService() {
    const produtos = await produtoHttpClient.buscarProdutos();

    produtos.forEach(produto => validarProduto(produto));

    return produtos;
}

// Busca produto por ID
export async function buscarProdutoPorIdService(id) {
    const produto = await produtoHttpClient.buscarProdutoPorId(id);

    if (produto !== null) {
        validarProduto(produto);
    }

    return produto;
}

// Cria um novo produto
export async function criarProdutoService(produto) {
    validarNovoProduto(produto);

    return await produtoHttpClient.criarProduto(produto);
}

// Consulta produtos aplicando regras de negócio
export async function consultarProdutosService({ campo, operador, valor }) {

    if (!CAMPOS_PERMITIDOS.includes(campo)) {
        throw new Error(`Campo não permitido: ${campo}`);
    }

    if (!OPERADORES_PERMITIDOS.includes(operador)) {
        throw new Error(`Operador não permitido: ${operador}`);
    }

    if (campo === "preco" && !Number.isFinite(valor)) {
        throw new Error("O valor para preço deve ser um número válido.");
    }

    if (campo === "nome" && typeof valor !== "string") {
        throw new Error("O valor para nome deve ser um texto.");
    }

    const produtos = await buscarProdutosService();

    return produtos.filter(produto => {
        if (operador === "igual") {
            return produto[campo] === valor;
        }

        if (operador === "maior_que") {
            return produto[campo] > valor;
        }

        if (operador === "menor_que") {
            return produto[campo] < valor;
        }
    });
}

// Exclui um produto
export async function excluirProdutoService(id) {
    const resultado = await produtoHttpClient.excluirProduto(id);

    if (resultado !== null) {
        validarProduto(resultado.produto);
    }

    return resultado;
}
