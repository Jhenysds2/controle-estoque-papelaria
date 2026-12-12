import { useEffect, useState } from 'react';
import { api } from '../api';

const vazio = { nome: '', cnpj: '', endereco: '', telefone: '', email: '', contato: '' };

function validar(f) {
  const erros = {};
  if (!f.nome.trim()) erros.nome = 'Nome da empresa é obrigatório.';
  if (f.cnpj.replace(/\D/g, '').length !== 14) erros.cnpj = 'CNPJ deve ter 14 números.';
  if (!f.endereco.trim()) erros.endereco = 'Endereço é obrigatório.';
  if (f.telefone.replace(/\D/g, '').length < 10) erros.telefone = 'Telefone inválido.';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) erros.email = 'E-mail inválido.';
  if (!f.contato.trim()) erros.contato = 'Contato principal é obrigatório.';
  return erros;
}

export default function Fornecedores() {
  const [form, setForm] = useState(vazio);
  const [erros, setErros] = useState({});
  const [lista, setLista] = useState([]);
  const [mensagem, setMensagem] = useState('');

  const carregar = () => api('/fornecedores').then(setLista);
  useEffect(() => { carregar(); }, []);

  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    const errosForm = validar(form);
    setErros(errosForm);
    if (Object.keys(errosForm).length) {
      setMensagem('');
      return;
    }
    try {
      const r = await api('/fornecedores', 'POST', form);
      setMensagem(r.mensagem);
      setForm(vazio);
      carregar();
    } catch (err) {
      setMensagem(err.message);
    }
  }

  async function remover(id) {
    await api(`/fornecedores/${id}`, 'DELETE');
    carregar();
  }

  const campo = (name, label, placeholder, type = 'text') => (
    <div className="campo">
      <label>{label}</label>
      <input name={name} type={type} placeholder={placeholder} value={form[name]} onChange={mudar} />
      {erros[name] && <span className="erro">{erros[name]}</span>}
    </div>
  );

  return (
    <section>
      <h2>Cadastro de Fornecedor</h2>
      <form onSubmit={enviar} noValidate>
        {campo('nome', 'Nome da Empresa *', 'Insira o nome da empresa')}
        {campo('cnpj', 'CNPJ *', '00.000.000/0000-00')}
        {campo('endereco', 'Endereço *', 'Insira o endereço completo da empresa')}
        {campo('telefone', 'Telefone *', '(00) 0000-0000')}
        {campo('email', 'E-mail *', 'exemplo@fornecedor.com', 'email')}
        {campo('contato', 'Contato Principal *', 'Nome do contato principal')}
        <button type="submit">Cadastrar</button>
      </form>
      {mensagem && <p className="mensagem">{mensagem}</p>}

      <table>
        <thead>
          <tr><th>Nome</th><th>CNPJ</th><th>Telefone</th><th>E-mail</th><th></th></tr>
        </thead>
        <tbody>
          {lista.map((f) => (
            <tr key={f.id}>
              <td>{f.nome}</td><td>{f.cnpj}</td><td>{f.telefone}</td><td>{f.email}</td>
              <td><button onClick={() => remover(f.id)}>Excluir</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}