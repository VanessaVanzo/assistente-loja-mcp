import { perguntarIA } from "../iaService.js";

const resposta = await perguntarIA(
  "Olá! Apresente-se como assistente virtual de uma loja."
);

console.log("Resposta da IA:");
console.log(resposta);