# Sistema de Gerenciamento de Usuários - IFF Aula QC

## Descrição
Sistema web completo para gerenciar usuários com cadastro, validação e listagem.

### Tecnologias
- **Backend**: Node.js + Express
- **Frontend**: HTML5 + CSS3 + JavaScript
- **Arquitetura**: MVC (Model-View-Controller)

## Funcionalidades Implementadas

### ✅ Issue001: Listagem de Usuários
- Exibição de lista completa de usuários
- Interface responsiva
- Carregamento automático ao abrir a página

### ✅ Issue002: Cadastro de Usuários
- Formulário completo com validação
- Validação de email único
- Confirmação de senha obrigatória
- Armazenamento seguro dos dados
- Mensagens de erro claras

## Como Executar

### Instalação
```bash
npm install
```

### Rodando o servidor
```bash
npm start
```

O servidor rodará em `http://localhost:3000`

## Estrutura do Projeto
```
├── controllers/
│   └── userController.js     (Lógica de negócio)
├── data/
│   └── data.js              (Dados em memória)
├── public/
│   ├── index.html           (Interface)
│   └── script.js            (Lógica frontend)
├── doc/
│   └── tarefas/             (Documentação das tarefas)
├── server.js                (Servidor Express)
└── package.json             (Dependências)
```

## Endpoints da API

### GET /api/users
Retorna lista de todos os usuários
```json
{
  "data": [...],
  "count": 2
}
```

### POST /api/users
Cria novo usuário
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "passwordConfirm": "senha123",
  "age": 25
}
```

## Requisitos Atendidos

- ✅ Padrão MVC implementado
- ✅ Validação de dados no backend
- ✅ Email único (sem duplicatas)
- ✅ Confirmação de senha obrigatória
- ✅ Mensagens de erro e sucesso
- ✅ Interface responsiva
- ✅ Código bem organizado e comentado
