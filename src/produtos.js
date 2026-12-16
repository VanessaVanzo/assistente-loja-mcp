// Produtos fictícios da loja
export const produtos = [
  { id: 1, nome: "Notebook", preco: 3500 },
  { id: 2, nome: "Mouse", preco: 80 },
  { id: 3, nome: "Teclado", preco: 150 },
];

// Busca todos os produtos
export function buscarProdutos() {
  return produtos;
}

// Busca um produto pelo ID
export function buscarProdutoPorId(id) {
  const produto = produtos.find(p => p.id === id);

  return produto ?? null;
}