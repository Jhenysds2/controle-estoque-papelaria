const { Router } = require('express');
const fornecedor = require('../controllers/fornecedorController');
const produto = require('../controllers/produtoController');
const associacao = require('../controllers/associacaoController');

const router = Router();

router.get('/fornecedores', fornecedor.listar);
router.post('/fornecedores', fornecedor.criar);
router.delete('/fornecedores/:id', fornecedor.remover);

router.get('/produtos', produto.listar);
router.post('/produtos', produto.criar);
router.delete('/produtos/:id', produto.remover);

router.get('/associacoes/:produtoId', associacao.listarPorProduto);
router.post('/associacoes', associacao.associar);
router.delete('/associacoes/:produtoId/:fornecedorId', associacao.desassociar);

module.exports = router;