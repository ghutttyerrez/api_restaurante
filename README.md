# 🍽️ API de Restaurante

Esta é uma API REST para gerenciar um restaurante. Ela permite o gerenciamento de produtos, mesas, sessões de mesas e pedidos.

## 🤔 Sobre o Projeto

Este projeto foi desenvolvido como parte dos estudos de back-end com Node.js. O objetivo foi criar uma API robusta e escalável para um sistema de restaurante, seguindo as melhores práticas de desenvolvimento de software.

## 🔗 API Endpoints

A seguir estão os endpoints disponíveis na API:

### 🍔 Produtos

- `GET /products`: Retorna uma lista de todos os produtos.
- `POST /products`: Cria um novo produto.
- `PUT /products/:id`: Atualiza um produto existente.
- `DELETE /products/:id`: Remove um produto.

### 🪑 Mesas

- `GET /tables`: Retorna uma lista de todas as mesas.

### ⏰ Sessões de Mesas

- `POST /tables_sessions`: Cria uma nova sessão de mesa.
- `GET /tables_sessions`: Retorna uma lista de todas as sessões de mesa.
- `PATCH /tables_sessions/:id`: Fecha uma sessão de mesa.

### 📝 Pedidos

- `POST /orders`: Cria um novo pedido.
- `GET /orders/table_sessions/:table_session_id`: Retorna uma lista de todos os pedidos de uma sessão de mesa.
- `GET /orders/table_sessions/:table_session_id/total`: Retorna o valor total de uma sessão de mesa.

## 🗃️ Banco de Dados

O banco de dados utilizado é o SQLite, e as migrações são gerenciadas pelo Knex. O esquema do banco de dados é o seguinte:

### Tabela `products`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| id | INTEGER | Chave Primária |
| name | TEXT | NOT NULL |
| price | DECIMAL | NOT NULL |
| stock | INTEGER | NOT NULL, DEFAULT 0 |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### Tabela `tables`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| id | INTEGER | Chave Primária |
| table_number | INTEGER | NOT NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### Tabela `table_sessions`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| id | INTEGER | Chave Primária |
| table_id | INTEGER | Chave Estrangeira para `tables.id` |
| opened_at | TIME | |
| closed_at | TIME | |

### Tabela `orders`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| id | INTEGER | Chave Primária |
| table_session_id | INTEGER | Chave Estrangeira para `table_sessions.id` |
| product_id | INTEGER | Chave Estrangeira para `products.id` |
| quantity | INTEGER | NOT NULL |
| price | DECIMAL | NOT NULL |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

## 🚀 Começando

Para começar a usar esta API, siga as instruções abaixo.

### ✅ Pré-requisitos

- Node.js
- npm

### 🛠️ Instalação

1. Clone o repositório:
   ```sh
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Rode as migrações do banco de dados:
   ```sh
   npm run knex -- migrate:latest
   ```
4. Inicie o servidor:
   ```sh
   npm run dev
   ```

## 💻 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Knex.js](https://knexjs.org/)
- [SQLite](https://www.sqlite.org/index.html)
- [TypeScript](https://www.typescriptlang.org/)