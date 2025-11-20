# Guia para Publicar no GitHub

## Pré-requisitos

1. Ter uma conta no GitHub (https://github.com)
2. Git instalado no seu computador
3. SSH ou token de autenticação configurado

## Passos para Criar e Fazer Push do Repositório

### 1. Criar um novo repositório no GitHub

1. Acesse https://github.com/new
2. Preencha os dados:
   - **Repository name**: `product-catalog-api`
   - **Description**: `API RESTful para gerenciar um catálogo simples de Produtos e Categorias`
   - **Visibility**: Escolha "Public" ou "Private" conforme desejar
3. **Não** selecione "Initialize this repository with" (já temos um repositório local)
4. Clique em "Create repository"

### 2. Adicionar o repositório remoto

Após criar o repositório no GitHub, você receberá instruções. Execute o comando a seguir, substituindo `seu-usuario` pelo seu nome de usuário do GitHub:

```bash
cd c:\Users\gheis\semanal
git remote add origin https://github.com/seu-usuario/product-catalog-api.git
```

Ou, se preferir usar SSH:

```bash
git remote add origin git@github.com:seu-usuario/product-catalog-api.git
```

### 3. Renomear a branch para main (opcional, mas recomendado)

```bash
git branch -M main
```

### 4. Fazer o primeiro push

```bash
git push -u origin main
```

Se solicitado, faça login com suas credenciais do GitHub ou autentique-se com seu token.

## Após o Push

Você verá mensagens como:

```
Enumerating objects: 17, done.
Counting objects: 100% (17/17), done.
Delta compression using up to 8 threads
Compressing objects: 100% (14/14), done.
Writing objects: 100% (17/17), 3.45 KiB | 1.73 MiB/s, done.
Total 17 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/seu-usuario/product-catalog-api.git
 * [new branch]      main -> main
branch 'main' created (track upstream branch 'main' from origin)
```

## Verificar o Repositório

Abra a URL do seu repositório no navegador:

```
https://github.com/seu-usuario/product-catalog-api
```

## Comandos Git Úteis

```bash
# Ver status dos arquivos
git status

# Ver o histórico de commits
git log --oneline

# Ver as branches
git branch -a

# Ver os remotes
git remote -v
```

## Próximas Submissões

Para fazer novos commits e pushes:

```bash
# 1. Modificar arquivos
# 2. Adicionar as mudanças
git add .

# 3. Criar um commit
git commit -m "Descrição das mudanças"

# 4. Fazer push
git push
```

## Solução de Problemas

### Erro: "fatal: unable to access 'https://github.com/...': The requested URL returned error: 403"

Isso geralmente significa que as credenciais estão incorretas. Use um token de acesso pessoal:

1. Acesse https://github.com/settings/tokens
2. Clique em "Generate new token"
3. Selecione os escopos necessários
4. Copie o token gerado
5. Use o token como senha quando solicitado

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"

Certifique-se de estar no diretório correto:

```bash
cd c:\Users\gheis\semanal
git remote -v
```

## Mais Informações

- [Documentação do GitHub](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
