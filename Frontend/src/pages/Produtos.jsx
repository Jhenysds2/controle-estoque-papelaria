import { useEffect, useState } from 'react';
import { api } from '../api';

const vazio = { nome: '', codigoBarras: '', descricao: '', quantidade: '', categoria: '', outraCategoria: '', validade: '', imagem: '' };
const categorias = ['Papelaria', 'Material Escolar', 'Escritório', 'Eletrônicos', 'Alimentos', 'Vestuário', 'Outro'];

function validar(f) {
  const erros = {};
  if (!f.nome.trim()) erros.nome = 'Nome do produto é obrigatório.';
  if (!/^\d+$/.test(f.codigoBarras)) erros.codigoBarras = 'Código de barras deve conter apenas números.';
  if (!f.descricao.trim()) erros.descricao = 'Descrição é obrigatória.';
  if (f.quantidade !== '' && Number(f.quantidade) < 0) erros.quantidade = 'Quantidade não pode ser negativa.';
  if (!f.categoria) erros.categoria = 'Selecione uma categoria.';
  if (f.categoria === 'Outro' && !f.outraCategoria.trim()) erros.outraCategoria = 'Informe a categoria.';
  return erros;
}

export default function Produtos() {
  const [form, setForm] = useState(vazio);
  const [erros, setErros] = useState({});
  const [lista, setLista] = useState([]);
  const [mensagem, setMensagem] = useState('');

  const carregar = () => api('/produtos').then(setLista);
  useEffect(() => { carregar(); }, []);

  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function escolherImagem(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => setForm({ ...form, imagem: leitor.result });
    leitor.readAsDataURL(arquivo);
  }

  async function enviar(e) {
    e.preventDefault();
    const errosForm = validar(form);
    setErros(errosForm);
    if (Object.keys(errosForm).length) {
      setMensagem('');
      return;
    }
    const { outraCategoria, ...produto } = form;
    if (produto.categoria === 'Outro') produto.categoria = outraCategoria;
    try {
      const r = await api('/produtos', 'POST', produto);
      setMensagem(r.mensagem);
      setForm(vazio);
      e.target.reset();
      carregar();
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function remover(id) {
    await api(`/produtos/${id}`, 'DELETE');
    carregar();
  }

  const erro = (name) => erros[name] && <span className="erro">{erros[name]}</span>;

  return (
    <section>
      <h2>Cadastro de Produto</h2>
      <form onSubmit={enviar} noValidate>
        <div className="campo">
          <label>Nome do Produto *</label>
          <input name="nome" placeholder="Insira o nome do produto" value={form.nome} onChange={mudar} />
          {erro('nome')}
        </div>
        <div className="campo">
          <label>Código de Barras *</label>
          <input name="codigoBarras" inputMode="numeric" placeholder="Insira o código de barras" value={form.codigoBarras} onChange={mudar} />
          {erro('codigoBarras')}
        </div>
        <div className="campo">
          <label>Descrição *</label>
          <input name="descricao" placeholder="Descreva brevemente o produto" value={form.descricao} onChange={mudar} />
          {erro('descricao')}
        </div>
        <div className="campo">
          <label>Quantidade em Estoque</label>
          <input name="quantidade" type="number" placeholder="Quantidade disponível" value={form.quantidade} onChange={mudar} />
          {erro('quantidade')}
        </div>
        <div className="campo">
          <label>Categoria *</label>
          <select name="categoria" value={form.categoria} onChange={mudar}>
            <option value="">Selecione uma categoria</option>
            {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {erro('categoria')}
        </div>
        {form.categoria === 'Outro' && (
          <div className="campo">
            <label>Qual categoria? *</label>
            <input name="outraCategoria" placeholder="Digite a categoria" value={form.outraCategoria} onChange={mudar} />
            {erro('outraCategoria')}
          </div>
        )}
        <div className="campo">
          <label>Data de Validade</label>
          <input name="validade" type="date" title="Selecione a data de validade" value={form.validade} onChange={mudar} />
        </div>
        <div className="campo">
          <label>Imagem do Produto</label>
          <input type="file" accept="image/*" onChange={escolherImagem} />
        </div>
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p className="mensagem">{mensagem}</p>}

      <table>
        <thead>
          <tr><th></th><th>Nome</th><th>Código</th><th>Qtd.</th><th>Categoria</th><th></th></tr>
        </thead>
        <tbody>
          {lista.map((p) => (
            <tr key={p.id}>
              <td>{p.imagem && <img src={p.imagem} alt="" className="miniatura" />}</td>
              <td>{p.nome}</td><td>{p.codigoBarras}</td><td>{p.quantidade}</td><td>{p.categoria}</td>
              <td><button onClick={() => remover(p.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}