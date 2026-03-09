# 🚀 API de Consulta ao GitHub

Este é um projeto didático desenvolvido para a disciplina de Desenvolvimento de Sistemas. O objetivo é criar uma API simples em **Node.js** que consome dados da API oficial do GitHub para listar os repositórios de um usuário.

## 🛠️ Tecnologias Utilizadas

* **Node.js**: Ambiente de execução Javascript.
* **Express**: Framework web para criação de rotas.
* **Axios**: Cliente HTTP para fazer requisições à API do GitHub.
* **Nodemon**: Ferramenta que reinicia o servidor automaticamente durante o desenvolvimento.

---

## 📥 Instalação e Configuração

Siga os passos abaixo para configurar o ambiente em sua máquina:

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** instalado. Você pode verificar digitando no terminal:
bash
```node -v```

### 2. Crie uma pasta para seu projeto:

```mkdir api-github-aula```
```cd api-github-aula```

### 3. Inicie o projeto node (Comando irá criar um arquivo de package já configurado)
```npm init -y```

### 4. Instalação do Express com Axios
```npm install express axios```

### 5. Instale o Nodemon como dependência de desenvolvimento
O Nodemon é um utilitário que monitora os arquivos do seu projeto. Se ele detectar que qualquer arquivo foi salvo (Ctrl + S), ele reinicia o processo do Node.js automaticamente para você.

```npm install --save-dev nodemon```

Execute o projeto!
```node index.js```

### 6. Como testar a API
Abra o seu navegador ou uma ferramenta como Postman/Insomnia e acesse a URL abaixo, substituindo {usuario} por um nome real do GitHub:
```http://localhost:3000/github/{usuario}```