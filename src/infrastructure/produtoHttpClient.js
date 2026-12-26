
export class ProdutoHttpClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async buscarProdutos() {

        const response = await fetch(this.baseUrl, {
            headers: {
                Authorization: `Bearer ${process.env.SERVICE_TOKEN}`
            }
        });


        if (!response.ok) {
            throw new Error(`Erro ao buscar produtos: ${response.status}`);
        }

        return response.json();
    }

    async buscarProdutoPorId(id) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            headers: {
                Authorization: `Bearer ${process.env.SERVICE_TOKEN}`
            }
        });

        if (response.status === 404) {
            return null;
        }

        if (!response.ok) {
            throw new Error(`Erro ao buscar produto: ${response.status}`);
        }

        return response.json();
    }

    async criarProduto(produto) {
        const response = await fetch(this.baseUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.SERVICE_TOKEN}`
            },
            body: JSON.stringify(produto)
        });

        if (!response.ok) {
            throw new Error(`Erro ao criar produto: ${response.status}`);
        }

        return response.json();
    }

    async excluirProduto(id) {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${process.env.SERVICE_TOKEN}`
            }
        });

        if (response.status === 404) {
            return null;
        }

        if (!response.ok) {
            throw new Error(`Erro ao excluir produto: ${response.status}`);
        }

        return response.json();
    }
}
