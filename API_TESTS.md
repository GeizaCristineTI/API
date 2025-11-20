# Exemplos de Testes da API

Este documento contém exemplos de como testar todos os endpoints da API.

## Usando cURL

### 1. Verificar se a API está rodando

```bash
curl http://localhost:3000/health
```

**Resposta esperada:**

```json
{ "message": "API is running" }
```

## TESTES DE CATEGORIAS

### 1. Criar uma nova categoria

```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos"}'
```

**Resposta esperada (201 Created):**

```json
{
  "id": 1,
  "name": "Eletrônicos",
  "updatedAt": "2025-11-20T10:30:45.000Z",
  "createdAt": "2025-11-20T10:30:45.000Z"
}
```

### 2. Listar todas as categorias

```bash
curl http://localhost:3000/categories
```

**Resposta esperada (200 OK):**

```json
[
  {
    "id": 1,
    "name": "Eletrônicos",
    "createdAt": "2025-11-20T10:30:45.000Z",
    "updatedAt": "2025-11-20T10:30:45.000Z",
    "products": []
  }
]
```

### 3. Buscar uma categoria pelo ID

```bash
curl http://localhost:3000/categories/1
```

**Resposta esperada (200 OK):**

```json
{
  "id": 1,
  "name": "Eletrônicos",
  "createdAt": "2025-11-20T10:30:45.000Z",
  "updatedAt": "2025-11-20T10:30:45.000Z",
  "products": []
}
```

### 4. Atualizar uma categoria

```bash
curl -X PUT http://localhost:3000/categories/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos e Informática"}'
```

**Resposta esperada (200 OK):**

```json
{
  "id": 1,
  "name": "Eletrônicos e Informática",
  "createdAt": "2025-11-20T10:30:45.000Z",
  "updatedAt": "2025-11-20T10:35:20.000Z"
}
```

### 5. Deletar uma categoria

```bash
curl -X DELETE http://localhost:3000/categories/1
```

**Resposta esperada (200 OK):**

```json
{ "message": "Categoria deletada com sucesso" }
```

## TESTES DE PRODUTOS

### 1. Criar uma nova categoria (se não existir)

```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Notebooks"}'
```

### 2. Criar um novo produto

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Notebook Dell",
    "description":"Notebook com processador Intel Core i7",
    "price":3500.00,
    "categoryId":1
  }'
```

**Resposta esperada (201 Created):**

```json
{
  "id": 1,
  "name": "Notebook Dell",
  "description": "Notebook com processador Intel Core i7",
  "price": "3500.00",
  "categoryId": 1,
  "updatedAt": "2025-11-20T10:40:00.000Z",
  "createdAt": "2025-11-20T10:40:00.000Z"
}
```

### 3. Listar todos os produtos

```bash
curl http://localhost:3000/products
```

**Resposta esperada (200 OK):**

```json
[
  {
    "id": 1,
    "name": "Notebook Dell",
    "description": "Notebook com processador Intel Core i7",
    "price": "3500.00",
    "categoryId": 1,
    "createdAt": "2025-11-20T10:40:00.000Z",
    "updatedAt": "2025-11-20T10:40:00.000Z",
    "category": {
      "id": 1,
      "name": "Notebooks"
    }
  }
]
```

### 4. Buscar um produto pelo ID

```bash
curl http://localhost:3000/products/1
```

**Resposta esperada (200 OK):**

```json
{
  "id": 1,
  "name": "Notebook Dell",
  "description": "Notebook com processador Intel Core i7",
  "price": "3500.00",
  "categoryId": 1,
  "createdAt": "2025-11-20T10:40:00.000Z",
  "updatedAt": "2025-11-20T10:40:00.000Z",
  "category": {
    "id": 1,
    "name": "Notebooks"
  }
}
```

### 5. Atualizar um produto

```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Notebook Dell XPS",
    "price":4500.00
  }'
```

**Resposta esperada (200 OK):**

```json
{
  "id": 1,
  "name": "Notebook Dell XPS",
  "description": "Notebook com processador Intel Core i7",
  "price": "4500.00",
  "categoryId": 1,
  "createdAt": "2025-11-20T10:40:00.000Z",
  "updatedAt": "2025-11-20T10:45:30.000Z"
}
```

### 6. Deletar um produto

```bash
curl -X DELETE http://localhost:3000/products/1
```

**Resposta esperada (200 OK):**

```json
{ "message": "Produto deletado com sucesso" }
```

## TESTES DE ERRO

### 1. Tentar acessar um recurso que não existe

```bash
curl http://localhost:3000/categories/999
```

**Resposta esperada (404 Not Found):**

```json
{ "error": "Categoria não encontrada" }
```

### 2. Criar uma categoria sem nome

```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Resposta esperada (400 Bad Request):**

```json
{ "error": "Nome é obrigatório" }
```

### 3. Criar um produto com categoryId inválida

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Produto Teste",
    "price":100.00,
    "categoryId":999
  }'
```

**Resposta esperada (404 Not Found):**

```json
{ "error": "Categoria não encontrada" }
```

### 4. Criar uma categoria com nome duplicado

```bash
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos"}'

curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos"}'
```

**Segunda resposta esperada (400 Bad Request):**

```json
{ "error": "Categoria com este nome já existe" }
```

## LOGS NO CONSOLE

Quando você executar as requisições, verá logs no console como:

```
[GET] /health
[POST] /categories
[GET] /categories
[GET] /categories/1
[PUT] /categories/1
[DELETE] /categories/1
[POST] /products
[GET] /products
[GET] /products/1
[PUT] /products/1
[DELETE] /products/1
```

## Usando Postman

Você também pode usar Postman (https://www.postman.com/) para testar a API:

1. Importe ou crie requisições para cada endpoint
2. Configure os headers `Content-Type: application/json`
3. Use os exemplos de bodies JSON acima
4. Teste todos os métodos HTTP (GET, POST, PUT, DELETE)

## Script de Teste Completo (Bash)

Crie um arquivo `test-api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:3000"

echo "=== Testando API de Produtos e Categorias ==="
echo ""

echo "1. Criar uma categoria"
curl -X POST $BASE_URL/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos"}'
echo ""

echo "2. Listar categorias"
curl $BASE_URL/categories
echo ""

echo "3. Criar um produto"
curl -X POST $BASE_URL/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Notebook","price":3500,"categoryId":1}'
echo ""

echo "4. Listar produtos"
curl $BASE_URL/products
echo ""

echo "=== Testes concluídos ==="
```

Execute com:

```bash
bash test-api.sh
```
