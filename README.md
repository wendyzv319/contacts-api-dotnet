# Contacts API

Aplicação simples para **gerenciamento de contatos**, desenvolvida com **ASP.NET Core** no backend e **React (Vite)** no frontend.

Permite **criar, listar, editar e remover contatos** através de uma API REST e uma interface web simples.

---

# Tecnologias Utilizadas

## Backend
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- Swagger / OpenAPI

## Frontend
- React
- Vite
- Axios
- CSS básico

---

# Funcionalidades

A aplicação permite:

- Listar todos os contatos
- Buscar contato por ID
- Adicionar novo contato
- Editar contato existente
- Remover contato

---


# Estrutura do Projeto

```text
contacts-api-dotnet
│
├── Contacts.Api
│   ├── Controllers
│   ├── Services
│   ├── DTOs
│   ├── Models
│   └── Data
│
└── contacts-ui
    ├── components
    ├── services
    └── App.jsx

```

# Como rodar o projeto

## Backend (.NET Core)

### 1. Acesse a pasta do backend:
```bash
cd Contacts.Api
```

### 2. Restaure os pacotes:

```bash
dotnet restore
```

### 3. Execute as migrações e crie o banco:

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 4. Execute a aplicação:

```bash
dotnet run
```

Acesse:

```http
http://localhost:5000/swagger
```

para testar os endpoints da API.



## Frontend (React)

### 1. Entre na pasta do frontend:

```bash
cd contacts-ui
```

### 2. Instale as dependências:

```bash
npm install
```

### 3. Execute a aplicação:

```bash
npm run dev
```

Acesse:
```http
http://localhost:5173
```
