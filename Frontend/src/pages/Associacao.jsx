import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Associacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [produtoId, setProdutoId] = useState('');
  const [fornecedorId, setFornecedorId] = useState('');
  const [associados, setAssociados] = useState([]);
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    api('/produtos').then(setProdutos);
    api('/fornecedores').then(setFornecedores);
  }, []);

  const produto = produtos.find((p) => p.id === Number(produtoId));

  const carregarAssociados = (id) => {
    if (id) api(`/associacoes/${id}`).then(setAssociados);
    else setAssociados([]);
  };

  function escolherProduto(e) {
    setProdutoId(e.target.value);
    setMensagem('');
    carregarAssociados(e.target.value);
  }

  async function associar() {
    try {
      const r = await api('/associacoes', 'POST', { produtoId, fornecedorId });
      setMensagem(r.mensagem);
      carregarAssociados(produtoId);
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function desassociar(fId) {
    const r = await api(`/associacoes/${produtoId}/${fId}`, 'DELETE');
    setMensagem(r.mensagem);
    carregarAssociados(produtoId);
  }

  return (
    <section>
      <h2>Associação de Fornecedor a Produto</h2>

      <div className="campo">
        <label>Produto</label>
        <select value={produtoId} onChange={escolherProduto}>
          <option value="">Selecione um produto</option>
          {produtos.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
      </div>

      {produto && (
        <>
          <h3>Detalhes do Produto</h3>
          <div className="detalhes">
            {produto.imagem && <img src={produto.imagem} alt="" className="miniatura" />}
            <div className="campo"><label>Nome do Produto</label><input value={produto.nome} readOnly /></div>
            <div className="campo"><label>Código de Barras</label><input value={produto.codigoBarras} readOnly /></div>
            <div className="campo"><label>Descrição</label><input value={produto.descricao} readOnly /></div>
          </div>

          <h3>Associação de Fornecedor</h3>
          <div className="linha">
            <select value={fornecedorId} onChange={(e) => setFornecedorId(e.target.value)}>
              <option value="">Selecione um fornecedor</option>
              {fornecedores.map((f) => <option key={f.id} value={f.id}>{f.nome}</option>)}
            </select>
            <button onClick={associar} disabled={!fornecedorId}>Associar Fornecedor</button>
          </div>
          {mensagem && <p className="mensagem">{mensagem}</p>}

          <h3>Fornecedores Associados</h3>
          <table>
            <thead><tr><th>Nome do Fornecedor</th><th>CNPJ</th><th></th></tr></thead>
            <tbody>
              {associados.map((f) => (
                <tr key={f.id}>
                  <td>{f.nome}</td><td>{f.cnpj}</td>
                  <td><button onClick={() => desassociar(f.id)}>Desassociar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}