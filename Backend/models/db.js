// "Banco de dados" simples salvo em um arquivo JSON
const fs = require('fs');
const path = require('path');

const arquivo = path.join(__dirname, '..', 'data.json');

function ler() {
  if (!fs.existsSync(arquivo)) {
    return { fornecedores: [], produtos: [], associacoes: [] };
  }
  return JSON.parse(fs.readFileSync(arquivo, 'utf-8'));
}

function salvar(dados) {
  fs.writeFileSync(arquivo, JSON.stringify(dados, null, 2));
}

function novoId(lista) {
  return lista.length ? Math.max(...lista.map((i) => i.id)) + 1 : 1;
}

module.exports = { ler, salvar, novoId };