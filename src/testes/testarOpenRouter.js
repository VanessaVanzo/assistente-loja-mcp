
import "dotenv/config";
import { OpenRouter } from "@openrouter/sdk";

const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY
});


const response = await openrouter.chat.send({
  chatRequest: {
    model: "openrouter/free",
    messages: [
      {
        role: "user",
        content: "Responda em português: Olá! Estou conectado ao OpenRouter."
      }
    ],
    stream: false
  }
});

console.log("Resposta da IA:");
console.log(response.choices[0].message.content);

