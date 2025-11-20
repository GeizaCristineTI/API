# ⚡ Quick Start Guide

## 🎯 Comece em 5 Minutos

### Passo 1: Instale as Dependências

```bash
cd c:\Users\gheis\semanal
npm install
```

### Passo 2: Configure o Banco de Dados

Edite o arquivo `.env`:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=root
DB_NAME=product_catalog
NODE_ENV=development
```

Crie o banco de dados no MySQL:

```bash
mysql -u root -p
CREATE DATABASE product_catalog;
EXIT;
```

### Passo 3: Execute as Migrations

```bash
npm run migrate
```

### Passo 4: Inicie o Servidor

```bash
npm run dev
```

Você verá:

```
Servidor rodando na porta 3000
```

## 🧪 Teste a API em 30 Segundos

Abra outro terminal e execute:

```bash
# Criar uma categoria
curl -X POST http://localhost:3000/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Eletrônicos"}'

# Listar categorias
curl http://localhost:3000/categories

# Criar um produto
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Notebook","price":3500,"categoryId":1}'

# Listar produtos
curl http://localhost:3000/products
```

## 📚 Documentos Importantes

1. **README.md** - Documentação completa
2. **API_TESTS.md** - Exemplos de todos os endpoints
3. **GITHUB_SETUP.md** - Como publicar no GitHub
4. **PROJECT_SUMMARY.md** - Resumo do projeto

## 🚀 Publish no GitHub

```bash
# 1. Criar repositório em https://github.com/new
#    Nome: product-catalog-api

# 2. Adicionar remoto (substitua seu-usuario)
git remote add origin https://github.com/seu-usuario/product-catalog-api.git

# 3. Fazer push
git push -u origin main
```

## 📋 Checklist de Verificação

- [x] ✅ Models criados (Category e Product)
- [x] ✅ Relacionamento 1:N configurado
- [x] ✅ Migrations criadas
- [x] ✅ Controllers implementados
- [x] ✅ Rotas CRUD funcionando
- [x] ✅ Middleware de log ativo
- [x] ✅ Variáveis de ambiente configuradas
- [x] ✅ Banco de dados sincronizado
- [x] ✅ Documentação completa
- [x] ✅ Git inicializado e commitado

## 🔍 Verificar Logs

Ao fazer requisições, você verá logs como:

```
[POST] /categories
[GET] /categories
[GET] /categories/1
[PUT] /categories/1
[DELETE] /categories/1
[POST] /products
[GET] /products
[GET] /products/1
```

## ⚠️ Problemas Comuns

### Erro: "connect ECONNREFUSED 127.0.0.1:3306"

- Certifique-se de que MySQL está rodando
- Verifique credenciais em `.env`

### Erro: "EADDRINUSE :::3000"

- Outra aplicação está usando a porta 3000
- Use: `npm run dev -- --port 3001`

### Erro: "Sequelize não consegue sincronizar"

- Execute: `npm run migrate:undo:all`
- Depois: `npm run migrate`

## 📞 Precisa de Help?

Veja os arquivos de documentação:

- Perguntas gerais? → README.md
- Como testar? → API_TESTS.md
- Como publicar? → GITHUB_SETUP.md
- Visão geral? → PROJECT_SUMMARY.md

## 🎉 Você está pronto!

A API está 100% funcional e documentada. Basta iniciar e começar a usar!

```bash
npm run dev
```

Enjoy! 🚀
