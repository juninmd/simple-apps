<div align="center">

# Quake Log Parser API

**API REST em Node.js que lê o log de um servidor de Quake 3 Arena e devolve, por partida, o total de kills, os jogadores e o placar de cada um.**<br/>
Um `GET /api/v1/games` transforma o `games.log` em JSON pronto para consumir.

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=Mocha&logoColor=white)
![License](https://img.shields.io/badge/license-ISC-blue?style=for-the-badge)

<br/>

<img src=".github/assets/readme-header.svg" alt="Requisição GET /api/v1/games/2 lendo o games.log e a resposta JSON com total_kills, players e kills" width="860" />

</div>

Uma API REST desenvolvida em Node.js para ler e interpretar logs de partidas de Quake 3 Arena, retornando um agrupamento de dados organizados com estatísticas dos jogadores.

## 📑 Tabela de Conteúdos

- [Por que Node?](#-por-que-node)
- [Como funciona](#-como-funciona)
- [Requisitos](#-requisitos)
- [Instalação](#-instalação)
- [Como usar (API)](#-como-usar-api)
- [Configuração](#-configuração)
- [Testes](#-testes)
- [Limitações conhecidas](#-limitações-conhecidas)
- [Licença](#-licença)

## 💡 Por que Node?
Pela simplicidade, natureza assíncrona e rapidez que o ecossistema Node.js proporciona para leitura de arquivos e criação de serviços web.

## 🧭 Como funciona

```mermaid
flowchart LR
    C[Cliente HTTP] --> A[app.js + cors.js]
    A --> Q[controller/quakeController.js]
    Q --> S[service/quakeService.js]
    S --> P[service/logParserService.js]
    P -->|mtime + tamanho| M[(cache em memória)]
    P --> R[service/logReaderService.js]
    R --> L[(LOG_FILE<br/>padrão: games.log)]
```

- `logReaderService` lê o log (`LOG_FILE`) e separa em linhas.
- `logParserService` abre uma partida a cada `InitGame`, registra jogadores em `ClientUserinfoChanged` e conta cada linha `Kill:`.
- `logParserService` mantém o resultado do parse em cache por processo, usando o caminho, o `mtime` e o tamanho do log como chave; o arquivo só é relido e reinterpretado quando muda.
- `quakeService` expõe a lista completa e a busca por partida (404 quando não existe).

## ⚙️ Requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas:
- [Node.js](https://nodejs.org/en/) (versão LTS)
- [pnpm](https://pnpm.io/) 10 (o repositório usa `pnpm-lock.yaml` e os overrides de segurança em `pnpm.overrides`, aplicados pelo pnpm)

## 🚀 Instalação

1. Clone este repositório para a sua máquina.
2. Acesse a pasta do projeto via terminal.
3. Instale as dependências com pnpm:

```bash
pnpm install
```

## 🌐 Como usar (API)

Para iniciar o servidor, execute o seguinte comando:

```bash
pnpm start
```

A aplicação será iniciada e estará disponível no seguinte endereço:
`http://localhost:4500/`

Se a porta estiver ocupada ou `PORT` não for um número de 1 a 65535, a API não sobe: ela explica o motivo e sai com código 1.

> **Observação:** Esta será a configuração padrão caso as variáveis de ambiente `process.env.URL`, `process.env.PORT` e `process.env.VERSION` não estejam definidas.

### Endpoints Disponíveis

Você pode utilizar ferramentas como **Postman**, **Insomnia** ou **cURL** para consumir os endpoints.

| Método | Rota | Resposta |
|---|---|---|
| GET | `/api/v1/games` | `200` com um objeto `game_1` ... `game_N` (21 partidas no `games.log` incluído) |
| GET | `/api/v1/games/:game` | `200` com a partida `game_<n>`; `404` se não existir |
| GET | `/health` | `200` com `{"status":"ok","games":21}` quando o log pode ser lido; `503` quando não pode |

**1. Listar todas as partidas:**
```bash
curl -X GET -H "Cache-Control: no-cache" "http://localhost:4500/api/v1/games"
```

**2. Listar dados de uma partida específica (ex: partida 1):**
```bash
curl -X GET -H "Cache-Control: no-cache" "http://localhost:4500/api/v1/games/1"
```

Exemplo de resposta para `/api/v1/games/2`:

```json
{"total_kills":11,"players":["Isgalamido","Dono da Bola","Mocinha"],"kills":{"Isgalamido":-7,"Dono da Bola":0,"Mocinha":0}}
```

Partida inexistente (`/api/v1/games/999`):

```json
{"erro":"Esse game não foi encontrado em nosso log.","statusCode":404}
```

Resposta real capturada do servidor local:

![Resposta real de GET /api/v1/games/2 e do erro 404 para a partida inexistente](docs/evidence/api-games.png)

Regras de contagem: cada linha `killed` soma em `total_kills`; morte causada por `<world>` subtrai 1 do jogador morto; suicídio (matador igual ao morto) não pontua.

## 🔧 Configuração

| Variável | Propósito | Obrigatória / padrão | Exemplo |
|---|---|---|---|
| `URL` | Host exibido no log de inicialização | não / `http://localhost` | `http://0.0.0.0` |
| `PORT` | Porta HTTP da API | não / `4500` | `8080` |
| `VERSION` | Número usado no prefixo da rota (`/api/v<VERSION>`) | não / `1` | `2` |
| `LOG_FILE` | Log do servidor de Quake que a API lê | não / `games.log` na raiz do projeto | `/srv/quake3/baseq3/games.log` |

Para ler o log do seu servidor, aponte `LOG_FILE` para ele:

```bash
LOG_FILE=/srv/quake3/baseq3/games.log node app.js
```

Um caminho relativo vale a partir da pasta onde o processo foi iniciado. Se o arquivo não existir ou não puder ser lido, a API não sobe: ela mostra o caminho e sai com código 1. O repositório traz dois exemplos: `games.log` (21 partidas) e `light.log` (4 partidas).

## 🧪 Testes

O projeto utiliza o **Mocha** para a execução dos testes automatizados.

O Mocha vem nas `devDependencies`; depois de instalar, rode:

```bash
pnpm test
```

O `app.js` só chama `listen` quando é o entrypoint, então a suíte (supertest) termina sozinha.

## ⚠️ Limitações conhecidas

- Eventos que aparecem antes do primeiro `InitGame` (log truncado ou rotacionado) são ignorados.
- Não há paginação: `GET /api/v1/games` sempre devolve todas as partidas do log.
- O cache do log é local ao processo e invalidado por `mtime` + tamanho do arquivo; cada instância mantém o seu próprio cache.
- Só os eventos `InitGame`, `ClientUserinfoChanged` e `Kill` são interpretados; os demais eventos do log são ignorados.
- O CORS libera qualquer origem (`*`) apenas para `GET`.

## 📄 Licença

ISC, conforme declarado em `package.json`. O repositório não possui arquivo `LICENSE`.
