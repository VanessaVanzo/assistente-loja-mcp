import { ChatOpenRouter } from "@langchain/openrouter";
import dotenv from "dotenv";

dotenv.config();

export  const modelo = new ChatOpenRouter({
  model: "openrouter/free",
  temperature: 0.7,
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function perguntarIA(pergunta) {
  const resposta = await modelo.invoke(pergunta);

  return resposta.content;
}