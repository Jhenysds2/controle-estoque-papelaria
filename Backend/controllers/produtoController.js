const db = require('../models/db');

function listar(req, res) {
  res.json(db.ler().produtos);
}

function criar(req, res) {
  const { nome, codigoBarras, descricao, quantidade, categoria, validade, imagem } = req.body;
  if (!nome || !codigoBarras || !descricao || !categoria) {
    return res.status(400).json({ mensagem: 'Preencha todos os campos obrigatórios.' });
  }

  const dados = db.ler();
  if (dados.produtos.some((p) => p.codigoBarras === codigoBarras)) {
    return res.status(400).json({ mensagem: 'Produto com este código de barras já está cadastrado!' });
  }

  const produto = {
    id: db.novoId(dados.produtos),
    nome,
    codigoBarras,
    descricao,
    quantidade: Number(quantidade) || 0,
    categoria,
    validade: validade || '',
    imagem: imagem || '',
  };
  dados.produtos.push(produto);
  db.salvar(dados);
  res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', produto });
}

function remover(req, res) {
  const id = Number(req.params.id);
  const dados = db.ler();
  dados.produtos = dados.produtos.filter((p) => p.id !== id);
  dados.associacoes = dados.associacoes.filter((a) => a.produtoId !== id);
  db.salvar(dados);
  res.json({ mensagem: 'Produto removido.' });
}

module.exports = { listar, criar, remover };