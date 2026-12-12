# Controle de Estoque - Papelaria

Projeto Integrador Full Stack: sistema de controle de estoque com cadastro de fornecedores, cadastro de produtos e associação de fornecedores a produtos.

## Tecnologias
- **Backend:** Node.js + Express
- **Frontend:** React + Vite
- **Dados:** arquivo JSON (`Backend/data.json`)

## Estrutura
```
Controle_estoque_papelaria/
├── Backend/
│   ├── controllers/   # regras de negócio (fornecedor, produto, associação)
│   ├── models/        # leitura e gravação dos dados
│   ├── routes/        # rotas da API
│   └── server.js
└── Frontend/
    └── src/
        ├── pages/     # telas: Fornecedores, Produtos, Associação
        ├── api.js     # comunicação com o backend
        └── App.jsx
```

## Como rodar

**Backend** (porta 3000):
```bash
cd Backend
npm install
npm start
```

**Frontend** (porta 5173), em outro terminal:
```bash
cd Frontend
npm install
npm run dev
```

Acesse: http://localhost:5173

## Rotas da API
| Método | Rota | Descrição |
|---|---|---|
| GET | /api/fornecedores | Lista fornecedores |
| POST | /api/fornecedores | Cadastra fornecedor |
| DELETE | /api/fornecedores/:id | Remove fornecedor |
| GET | /api/produtos | Lista produtos |
| POST | /api/produtos | Cadastra produto |
| DELETE | /api/produtos/:id | Remove produto |
| GET | /api/associacoes/:produtoId | Fornecedores de um produto |
| POST | /api/associacoes | Associa fornecedor a produto |
| DELETE | /api/associacoes/:produtoId/:fornecedorId | Desassocia |

## Funcionalidades (histórias de usuário)
- Cadastro de fornecedor com validação de campos e CNPJ único
- Cadastro de produto com validação, categoria, imagem e código de barras único
- Associação e desassociação de fornecedores a produtos

## Autora
Jhenyfer ([@Jhenysds2](https://github.com/Jhenysds2))