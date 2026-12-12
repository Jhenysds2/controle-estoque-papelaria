import { useState } from 'react';
import Fornecedores from './pages/Fornecedores';
import Produtos from './pages/Produtos';
import Associacao from './pages/Associacao';

export default function App() {
  const [pagina, setPagina] = useState('fornecedores');

  return (
    <div className="container">
      <h1>Controle de Estoque - Papelaria</h1>
      <nav>
        <button onClick={() => setPagina('fornecedores')}>Fornecedores</button>
        <button onClick={() => setPagina('produtos')}>Produtos</button>
        <button onClick={() => setPagina('associacao')}>Associação</button>
      </nav>

      {pagina === 'fornecedores' && <Fornecedores />}
      {pagina === 'produtos' && <Produtos />}
      {pagina === 'associacao' && <Associacao />}
    </div>
  );
}