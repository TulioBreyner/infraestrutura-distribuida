# Imagem Docker de uma aplicação Node.js

## Objetivo
Esta aplicação Node.js executa um servidor web Express na porta `3000` e gera um arquivo `data.json` contendo o campo `timedate` com a data e hora local do sistema no formato JSON.

## Estrutura do projeto
- `server.js` - servidor Express que gera `data.json`.
- `package.json` - dependencias do node.
- `dockerfile` - define a imagem Docker.
- `.dockerignore` - arquivo para listar o que nao vai ser rastreado na imagem Docker.

## Como construir a imagem Docker
No diretório do projeto, execute:

```bash
docker build -t node-docker-app .
```

## Como executar o contêiner
Depois de construir a imagem, execute:

```bash
docker run -d -p 3000:3000 --name node-docker-app node-docker-app
```

Isso inicia o contêiner em segundo plano e mapeia a porta `3000` do contêiner para a porta `3000` da máquina local.

## Como testar a aplicação
1. Abra o navegador em:

```text
http://localhost:3000
```

2. A aplicação deve exibir uma mensagem indicando que o servidor está ativo e que o arquivo `data.json` foi gerado.

3. Se você estiver usando Docker direto no host, o arquivo `data.json` será criado dentro do contêiner. Para verificar, execute:

```bash
docker exec node-docker-app cat /app/data.json
```

ou para abrir um shell no contêiner:

```bash
docker exec -it node-docker-app sh
```

## Parar o contêiner
```bash
docker stop node-docker-app
```

## Remover o contêiner

```bash
docker rm node-docker-app
```
