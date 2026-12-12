const URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function api(caminho, metodo = 'GET', corpo) {
  const resp = await fetch(URL + caminho, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const dados = await resp.json();
  if (!resp.ok) throw new Error(dados.mensagem);
  return dados;
}