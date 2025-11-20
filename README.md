# Product Catalog API

Uma API RESTful para gerenciar um catálogo simples de Produtos e Categorias, desenvolvida com Node.js, Express e Sequelize.

## Descrição do Projeto

Esta aplicação implementa operações CRUD (Create, Read, Update, Delete) para duas entidades principais:

- **Categorias**: Categorias de produtos
- **Produtos**: Produtos que pertencem a uma categoria

O relacionamento entre as entidades é do tipo Um-para-Muitos (1:N), onde uma categoria pode ter vários produtos, mas um produto pertence a apenas uma categoria.

## Tecnologias Utilizadas

- Node.js
- Express
- Sequelize (ORM)
- MySQL
- Dotenv (Gerenciamento de variáveis de ambiente)

## Pré-requisitos

Antes de começar, você precisará ter instalado:

- Node.js (v14 ou superior)
- MySQL (ou MariaDB)
- npm ou yarn

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/product-catalog-api.git
cd product-catalog-api
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

   - Copie o arquivo `.env.example` para `.env`:

   ```bash
   cp .env.example .env
   ```

   - Edite o arquivo `.env` com suas credenciais do banco de dados:

   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=seu_usuario
   DB_PASS=sua_senha
   DB_NAME=product_catalog
   NODE_ENV=development
   ```

4. Crie o banco de dados (se não existir):

```bash
mysql -u seu_usuario -p
CREATE DATABASE product_catalog;
EXIT;
```

5. Execute as migrations para criar as tabelas:

```bash
npm run migrate
```

## Executando a Aplicação

Para iniciar a aplicação em modo produção:

```bash
npm start
```

Para iniciar em modo desenvolvimento (com nodemon para recarregar automaticamente):

```bash
npm run dev
```

A API estará disponível em `http://localhost:3000`

## Endpoints da API

### Categorias

#### Criar uma categoria

```
POST /categories
Content-Type: application/json

{
  "name": "Eletrônicos"
}
```

#### Listar todas as categorias

```
GET /categories
```

#### Buscar uma categoria por ID

```
GET /categories/:id
```

#### Atualizar uma categoria

```
PUT /categories/:id
Content-Type: application/json

{
  "name": "Novo nome da categoria"
}
```

#### Deletar uma categoria

```
DELETE /categories/:id
```

### Produtos

#### Criar um produto

```
POST /products
Content-Type: application/json

{
  "name": "Notebook",
  "description": "Notebook de alta performance",
  "price": 3500.00,
  "categoryId": 1
}
```

#### Listar todos os produtos

```
GET /products
```

#### Buscar um produto por ID

```
GET /products/:id
```

#### Atualizar um produto

```
PUT /products/:id
Content-Type: application/json

{
  "name": "Notebook Atualizado",
  "description": "Descrição atualizada",
  "price": 4000.00,
  "categoryId": 1
}
```

#### Deletar um produto

```
DELETE /products/:id
```

## Estrutura do Projeto

```
product-catalog-api/
├── src/
│   ├── config/
│   │   └── database.js          # Configuração do Sequelize
│   ├── controllers/
│   │   ├── CategoryController.js # Controller de categorias
│   │   └── ProductController.js  # Controller de produtos
│   ├── middlewares/
│   │   └── logMiddleware.js      # Middleware de logging
│   ├── migrations/
│   │   ├── 20251120000001-create-categories.js
│   │   └── 20251120000002-create-products.js
│   ├── models/
│   │   ├── index.js             # Index de models
│   │   ├── Category.js          # Model de categoria
│   │   └── Product.js           # Model de produto
│   ├── routes/
│   │   ├── categoryRoutes.js     # Rotas de categorias
│   │   └── productRoutes.js      # Rotas de produtos
│   └── server.js                # Arquivo principal da aplicação
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore                   # Arquivos ignorados pelo Git
├── .sequelizerc                 # Configuração do Sequelize CLI
├── package.json                 # Dependências do projeto
└── README.md                    # Este arquivo
```

## Variáveis de Ambiente

O arquivo `.env` deve conter as seguintes variáveis:

```
DB_HOST=localhost              # Host do banco de dados
DB_PORT=3306                   # Porta do banco de dados
DB_USER=root                   # Usuário do banco de dados
DB_PASS=root                   # Senha do banco de dados
DB_NAME=product_catalog        # Nome do banco de dados
NODE_ENV=development           # Ambiente (development, test, production)
```

## Scripts Disponíveis

- `npm start` - Inicia a aplicação em modo produção
- `npm run dev` - Inicia a aplicação em modo desenvolvimento com nodemon
- `npm run migrate` - Executa as migrations pendentes
- `npm run migrate:undo` - Desfaz a última migration
- `npm run migrate:undo:all` - Desfaz todas as migrations

## Middleware de Logging

A aplicação inclui um middleware simples que registra todas as requisições HTTP no console com o seguinte formato:

```
[MÉTODO] /rota
```

Exemplo:

```
[GET] /categories
[POST] /products
[PUT] /categories/1
[DELETE] /products/2
```

## Tratamento de Erros

A API retorna mensagens de erro adequadas para diferentes situações:

- **400 Bad Request**: Dados inválidos ou faltantes
- **404 Not Found**: Recurso não encontrado
- **500 Internal Server Error**: Erro no servidor

## Relacionamento entre Entidades

### Diagrama do Relacionamento

```
Categoria (1) -------- (N) Produto
  - id (PK)             - id (PK)
  - name                - name
                        - description
                        - price
                        - categoryId (FK)
```

### Comportamento em Cascata

- Ao deletar uma categoria, todos os produtos associados a ela também são deletados (ON DELETE CASCADE)
- Ao atualizar o ID de uma categoria, todos os produtos associados são atualizados automaticamente (ON UPDATE CASCADE)

## Exemplo de Uso com cURL

```bash
# Criar uma categoria
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name": "Eletrônicos"}'

# Listar todas as categorias
curl http://localhost:3000/categories

# Criar um produto
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Notebook", "description": "Notebook de alta performance", "price": 3500.00, "categoryId": 1}'

# Listar todos os produtos
curl http://localhost:3000/products

# Buscar um produto por ID
curl http://localhost:3000/products/1

# Atualizar um produto
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Notebook Atualizado", "price": 4000.00}'

# Deletar um produto
curl -X DELETE http://localhost:3000/products/1
```

## Contribuindo

Sinta-se livre para fazer fork do projeto e enviar pull requests com melhorias e correções.

## Licença

Este projeto está licenciado sob a Licença ISC.

## Autor

Desenvolvido como parte de um projeto educacional.

## Suporte

Para questões ou problemas, abra uma issue no repositório do GitHub.
