const LIMITE_REQUISICOES = 5;
const JANELA_TEMPO = 60 * 1000;

const requisicoes = new Map();

export function verificarLimite(chave) {
  const agora = Date.now();

  const registro = requisicoes.get(chave);

  if (!registro || agora - registro.inicio >= JANELA_TEMPO) {
    requisicoes.set(chave, {
      inicio: agora,
      quantidade: 1
    });

    return true;
  }

  if (registro.quantidade >= LIMITE_REQUISICOES) {
    return false;
  }

  registro.quantidade++;

  return true;
}