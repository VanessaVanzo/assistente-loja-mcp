import {
  buscarProdutos,
  buscarProdutoPorId
} from "../produtos.js";

export async function buscarProdutosService() {
  return buscarProdutos();
}

export async function buscarProdutoPorIdService(id) {
  return buscarProdutoPorId(id);
}