const db = require('../models/db');

const db = require('../models/db');

// Lista os fornecedores associados a um produto
function listarPorProduto(req, res) {
  const produtoId = Number(req.params.produtoId);
  const dados = db.ler();
  const ids = dados.associacoes.filter((a) => a.produtoId === produtoId).map((a) => a.fornecedorId);
  res.json(dados.fornecedores.filter((f) => ids.includes(f.id)));
}

function associar(req, res) {
  const produtoId = Number(req.body.produtoId);
  const fornecedorId = Number(req.body.fornecedorId);
  const dados = db.ler();

  if (!dados.produtos.some((p) => p.id === produtoId) || !dados.fornecedores.some((f) => f.id === fornecedorId)) {
    return res.status(404).json({ mensagem: 'Produto ou fornecedor não encontrado.' });
  }
  if (dados.associacoes.some((a) => a.produtoId === produtoId && a.fornecedorId === fornecedorId)) {
    return res.status(400).json({ mensagem: 'Fornecedor já está associado a este produto!' });
  }

  dados.associacoes.push({ produtoId, fornecedorId });
  db.salvar(dados);
  res.status(201).json({ mensagem: 'Fornecedor associado com sucesso ao produto!' });
}

function desassociar(req, res) {
  const produtoId = Number(req.params.produtoId);
  const fornecedorId = Number(req.params.fornecedorId);
  const dados = db.ler();
  dados.associacoes = dados.associacoes.filter(
    (a) => !(a.produtoId === produtoId && a.fornecedorId === fornecedorId)
  );
  db.salvar(dados);
  res.json({ mensagem: 'Fornecedor desassociado com sucesso!' });
}

module.exports = { listarPorProduto, associar, desassociar };