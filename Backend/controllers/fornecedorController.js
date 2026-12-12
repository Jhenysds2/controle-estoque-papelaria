const db = require('../models/db');

function listar(req, res) {
  res.json(db.ler().fornecedores);
}

function criar(req, res) {
  const { nome, cnpj, endereco, telefone, email, contato } = req.body;
  if (!nome || !cnpj || !endereco || !telefone || !email || !contato) {
    return res.status(400).json({ mensagem: 'Preencha todos os campos obrigatórios.' });
  }

  const dados = db.ler();
  if (dados.fornecedores.some((f) => f.cnpj === cnpj)) {
    return res.status(400).json({ mensagem: 'Fornecedor com esse CNPJ já está cadastrado!' });
  }

  const fornecedor = { id: db.novoId(dados.fornecedores), nome, cnpj, endereco, telefone, email, contato };
  dados.fornecedores.push(fornecedor);
  db.salvar(dados);
  res.status(201).json({ mensagem: 'Fornecedor cadastrado com sucesso!', fornecedor });
}

function remover(req, res) {
  const id = Number(req.params.id);
  const dados = db.ler();
  dados.fornecedores = dados.fornecedores.filter((f) => f.id !== id);
  dados.associacoes = dados.associacoes.filter((a) => a.fornecedorId !== id);
  db.salvar(dados);
  res.json({ mensagem: 'Fornecedor removido.' });
}

module.exports = { listar, criar, remover };