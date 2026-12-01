
import "dotenv/config";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { OpenRouter } from "@openrouter/sdk";

// 1. Conectar ao servidor MCP
const transport = new StdioClientTransport({
    command: "node",
    args: ["src/index.js"]
});

const client = new Client({
    name: "assistente-loja-cliente",
    version: "1.0.0"
});

//  Criar cliente OpenRouter
const openrouter = new OpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY
});

await client.connect(transport);

// Fluxo 1 — Prompt + Resource

const recursos = await client.listResources();

console.log("\nResources disponíveis:");
console.log(recursos);

const catalogo = await client.readResource({
    uri: "loja://produtos/catalogo",
});


const prompt = await client.getPrompt({
    name: "consultor-de-produtos",
    arguments: {
        necessidade: "Estou procurando um notebook para trabalhar e estudar."
    }
});

const instrucaoPrompt = prompt.messages[0].content.text;

const dadosCatalogo = catalogo.contents[0].text;

console.log("\nInstrução preparada para a IA:");
console.log(instrucaoPrompt);

console.log("\nCatálogo preparado para a IA:");
console.log(dadosCatalogo);

console.log("\nPrompt recebido do servidor:");
console.log(JSON.stringify(prompt, null, 2));

console.log("\nConteúdo do catálogo:");
console.log(catalogo);



const respostaRecomendacao = await openrouter.chat.send({
    chatRequest: {
        model: "openrouter/free",
        messages: [
            {
                role: "user",
                content: `${instrucaoPrompt}

Catálogo disponível:
${dadosCatalogo}`
            }
        ],
        stream: false
    }
});
console.log("\nRecomendação da IA:");
console.log(respostaRecomendacao.choices[0].message.content);

// Fluxo 2 — Tool Calling

// 2. Descobrir as ferramentas MCP
const resultado = await client.listTools();

// 3. Converter as ferramentas para o formato aceito pelo OpenRouter
const ferramentas = resultado.tools.map(ferramenta => ({
    type: "function",
    function: {
        name: ferramenta.name,
        description: ferramenta.description,
        parameters: ferramenta.inputSchema
    }
}));

console.log("Ferramentas enviadas para a IA:");
console.log(ferramentas);



// 5. Enviar pergunta e ferramentas para a IA
const resposta = await openrouter.chat.send({
    chatRequest: {
        model: "openrouter/free",
        messages: [
            {
                role: "user",
                content: "Qual é o produto de ID 2? Consulte a ferramenta adequada."
            }
        ],
        tools: ferramentas,
        toolChoice: "auto",
        stream: false
    }
});

// 6. Verificar a resposta da IA
if (!("choices" in resposta)) {
    throw new Error("Resposta inesperada do OpenRouter");
}

const mensagem = resposta.choices[0].message;

console.log("\nResposta inicial da IA:");
console.log(mensagem.content);

console.log("\nSolicitações de ferramentas:");
console.log(mensagem.toolCalls);

const resultadosFerramentas = [];
// 7. Executar a ferramenta solicitada pela IA
if (mensagem.toolCalls?.length > 0) {

    for (const chamada of mensagem.toolCalls) {

        const nomeFerramenta = chamada.function.name;

        const argumentos = JSON.parse(
            chamada.function.arguments
        );

        console.log("\nExecutando ferramenta:", nomeFerramenta);

        const resultadoFerramenta = await client.callTool({
            name: nomeFerramenta,
            arguments: argumentos
        });

        console.log("\nResultado da ferramenta:");
        console.log(resultadoFerramenta);

        resultadosFerramentas.push({
            role: "tool",
            toolCallId: chamada.id,
            content: resultadoFerramenta.content[0].text
        });

    }

    // Enviar todos os resultados para a IA
    const respostaFinal = await openrouter.chat.send({
        chatRequest: {
            model: "openrouter/free",
            messages: [
                {
                    role: "user",
                    content: "Qual é o produto de ID 2? Consulte a ferramenta adequada."
                },
                mensagem,
                ...resultadosFerramentas
            ],
            stream: false
        }
    });

    console.log("\nResposta final da IA:");
    console.log(respostaFinal.choices[0].message.content);

} else {
    console.log("\nA IA não solicitou nenhuma ferramenta.");
}

// 9. Encerrar a conexão MCP
await client.close();
