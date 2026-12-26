<div align="center">

<img src="assets/logo.svg" alt="Logotipo do Evangelho do Dia: um livro aberto com o sol nascendo atrás e uma cruz no centro" width="112" />

# Evangelho do Dia

**Oração, liturgia e fé diária direto no seu bolso e navegador.**<br/>
Leitura do Evangelho com narração em áudio, meditação, oração e propósito do dia, em tema claro ou escuro.

[![Validate](https://img.shields.io/github/actions/workflow/status/juninmd/evangelho-do-dia/validate.yml?branch=master&style=for-the-badge&label=validate)](https://github.com/juninmd/evangelho-do-dia/actions/workflows/validate.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/juninmd/evangelho-do-dia/deploy.yml?branch=master&style=for-the-badge&label=deploy)](https://github.com/juninmd/evangelho-do-dia/actions/workflows/deploy.yml)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br/>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshots/dark.png" />
  <img src=".github/assets/screenshots/home.png" alt="Três telas do app no celular: o Evangelho com a narração e o versículo em destaque, a meditação, e a oração com o propósito do dia marcado como cumprido" width="860" />
</picture>

<br/>

**[Abrir no navegador](https://juninmd.github.io/evangelho-do-dia/)**

</div>

> Um lugar calmo para rezar todo dia: a leitura, a voz que lê para você, uma meditação, uma oração e um gesto concreto de caridade. Sem conta, sem anúncio, sem rastreio, e funciona sem internet depois de aberto.

> [!IMPORTANT]
> O app alterna **três leituras escolhidas à mão**. Ele ainda não traz o Evangelho oficial de cada data. O tempo litúrgico, a cor e o ciclo mostrados são os do dia. Veja [Limitações](#-limitações-conhecidas).

## 🖼️ Telas

<table>
<tr>
<td width="33%"><img src=".github/assets/screenshots/narracao.png" alt="Narração tocando, com a barra mostrando trecho 3 de 10, a velocidade e o botão de parar" /><br/><b>Narração</b>: ouve a leitura em português, muda a velocidade e pausa sem perder o lugar.</td>
<td width="33%"><img src=".github/assets/screenshots/fonte.png" alt="Janela Tamanho do Texto com quatro opções, de 15 a 25 pixels" /><br/><b>Tamanho do texto</b>: quatro tamanhos, até 25 px, e a escolha fica salva.</td>
<td width="33%"><img src=".github/assets/screenshots/salvos.png" alt="Aba Salvos com três passagens guardadas, cada uma com partilhar e remover" /><br/><b>Salvos</b>: guarda as passagens no próprio aparelho para reler ou partilhar.</td>
</tr>
</table>

<sub>Capturas do app rodando no navegador, em 390 px. Troque o tema do GitHub para ver a versão escura do topo.</sub>

## ✨ Destaques de UI/UX & Funcionalidades

- 🕊️ **Design Litúrgico Transcendente**:
  - Paleta inspirada nas cores litúrgicas da Igreja Católica (Verde, Branco/Dourado, Roxo, Vermelho e Rosa).
  - Tema claro ("Pergaminho Sagrado") e escuro ("Santuário Noturno"): segue o aparelho até você escolher um.
  - Capitular iluminada clássica para abertura dos textos sagrados.
  - Textos e títulos em Literata, fonte desenhada para leitura longa e embarcada no app (`assets/fonts`, licença OFL).
- 🔊 **Narração em Áudio (Text-to-Speech)**:
  - Leitura em português brasileiro com a voz do aparelho ou do navegador (`expo-speech`), em 0.8x, 1.0x ou 1.2x.
  - A barra mostra o trecho em leitura; pausar e trocar a velocidade continuam do mesmo ponto.
- 🔠 **Ajuste Tipográfico Dinâmico**:
  - Modal com 4 níveis de escala tipográfica (Compacto, Padrão Nobre, Grande e Leitura Ampliada).
- 📅 **Navegação Temporal Litúrgica**:
  - Alternância rápida entre leituras de **Ontem**, **Hoje** e **Amanhã**.
- 🕊️ **Seções Contemplativas**:
  - **Evangelho**: texto sagrado com diálogo litúrgico interativo ("Glória a vós, Senhor").
  - **Meditação**: homilética explicativa e provocação espiritual.
  - **Oração & Propósito**: oração diária e propósito prático de caridade com marcação de cumprimento.
  - **Favoritos**: passagens salvas localmente com `AsyncStorage`.
- 📤 **Partilha & Cópia**:
  - Compartilhamento nativo de passagens formatadas para WhatsApp, Telegram e redes sociais.
- ♿ **Acessibilidade**:
  - Papéis e estados de acessibilidade nas abas, seletor de dia, modal de fonte e ações; alvos de toque de 44 dp e paleta com contraste ajustado nos dois temas.

## 🛠️ Tech Stack

- **Framework**: [Expo SDK 58](https://expo.dev/) (`expo` ~58.1), React Native 0.88, React 19 e `react-native-web`
- **Linguagem**: TypeScript em modo estrito (`strict: true`)
- **Áudio e UI**: `expo-speech`, `expo-font`, `expo-linear-gradient`, `expo-status-bar`, `@expo/vector-icons`
- **Persistência local**: `@react-native-async-storage/async-storage` (tema, fonte, favoritos e propósito)
- **Scraper**: Node.js + `axios` + `parse5` + `css-select` (`scripts/scrape-gospel.js`)
- **Envio ao Telegram**: `fetch` nativo do Node 24 direto na Bot API (`scripts/send-telegram.js`), sem biblioteca de cliente
- **Gerenciador de pacotes**: `pnpm` 10 via Corepack (`packageManager` em `package.json` + `pnpm-lock.yaml`)

## 🗺️ Como funciona

```mermaid
flowchart LR
  subgraph App["App Expo (mobile + web)"]
    A["App.tsx"]
    G["services/gospel-service.ts<br/>3 leituras curadas, rotação pelo dia do ano"]
    L["services/liturgical-calendar.ts<br/>tempo, cor e ciclo pela data"]
    S["services/storage-service.ts<br/>AsyncStorage: tema, fonte, favoritos, propósito"]
    P["services/speech-service.ts<br/>expo-speech pt-BR"]
    A --> G --> L
    A --> S
    A --> P
  end
  subgraph Pipeline["Pipeline de conteúdo (manual/opcional)"]
    SC["scripts/scrape-gospel.js<br/>Canção Nova via axios + parse5 + validação"]
    J["gospel-data.json<br/>(gerado, ignorado pelo git)"]
    ST["scripts/send-telegram.js<br/>fetch na Bot API"]
    SC --> J --> ST
  end
  ST --> TG["Canal do Telegram"]
```

- O app não busca o Evangelho na internet em tempo de execução: as leituras ficam em `services/gospel-service.ts` e são escolhidas pelo dia do ano.
- O scraper é um passo separado. Ele busca a página da Canção Nova com `axios` + `parse5` + `css-select` e grava `gospel-data.json`; quando o site muda, os seletores precisam ser conferidos (veja [docs/scraper.md](docs/scraper.md)).
- O envio ao Telegram lê `gospel-data.json`, escapa caracteres de Markdown e respeita o limite de 4096 caracteres da mensagem.
- Tokens do Telegram vêm apenas de variáveis de ambiente; nada sensível fica no repositório.

## 🚀 Como rodar

Precisa de Node.js 24+ e do Corepack, que instala a versão de `pnpm` declarada em `package.json`.

```bash
git clone https://github.com/juninmd/evangelho-do-dia.git
cd evangelho-do-dia
corepack enable                   # ativa o pnpm do projeto
pnpm install --frozen-lockfile    # dependências
pnpm web                          # abre no navegador, em http://localhost:8081
```

Outros comandos:

```bash
pnpm start            # servidor do Expo; leia o QR code com o Expo Go no celular
pnpm android          # abre no emulador ou aparelho Android
pnpm ios              # abre no simulador do iOS (macOS)
pnpm test             # typecheck e testes, o mínimo antes de um PR
pnpm build            # versão web em dist/
pnpm scrape           # baixa a leitura do dia para gospel-data.json (precisa de internet)
pnpm send-telegram    # envia gospel-data.json ao canal (precisa das variáveis abaixo)
```

## ⚙️ Configuração

Variáveis de ambiente usadas por `scripts/send-telegram.js`:

| Nome | Propósito | Obrigatória | Exemplo |
|---|---|---|---|
| `TELEGRAM_BOT_TOKEN` | Token do bot criado no @BotFather | Sim, para `send-telegram` | `123456:ABC-exemplo` |
| `TELEGRAM_CHAT_ID` | ID do canal de destino (costuma começar com `-100`) | Sim, para `send-telegram` | `-1001234567890` |

`CANCAO_NOVA_URL` é opcional e sobrescreve a URL padrão do scraper (útil em testes locais).

Os scripts leem o ambiente do processo, não o arquivo `.env`. Para usar um `.env` local (não versionado, modelo em `.env.example`): `node --env-file=.env scripts/send-telegram.js`.

## 📚 Documentação

| Documento | O que tem |
|---|---|
| [docs/telegram.md](docs/telegram.md) | Criar o bot e o canal, obter o token e o ID do chat |
| [docs/scraper.md](docs/scraper.md) | Conferir e atualizar os seletores quando o site mudar |
| [docs/architecture.md](docs/architecture.md) | Limites da arquitetura atual e próximos passos |
| [docs/roadmap.md](docs/roadmap.md) | Ideias para o futuro |
| [docs/references.md](docs/references.md) | Bibliotecas, fontes litúrgicas e referências de design |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Como relatar um problema e enviar um PR |
| [AGENTS.md](AGENTS.md) | Mapa do código e regras para agentes de IA |

## 🚧 Limitações conhecidas

- O app mostra três leituras curadas (`services/gospel-service.ts`), rotacionadas pelo dia do ano. Não é o Evangelho oficial do dia em todas as datas. Tempo litúrgico, cor e ciclo são calculados pela data (`services/liturgical-calendar.ts`), no calendário romano como celebrado no Brasil; memórias de santos não aparecem.
- `scripts/scrape-gospel.js` depende da estrutura HTML do site da Canção Nova; mudanças no site exigem atualizar os seletores (veja [docs/scraper.md](docs/scraper.md)). Confira o `gospel-data.json` gerado antes de enviar ao Telegram.
- A narração usa a voz pt-BR disponível no dispositivo ou navegador, então a qualidade varia.
- Favoritos e preferências ficam apenas no armazenamento local do dispositivo (sem sincronização em nuvem).
- Não há envio diário automático ao Telegram neste repositório: rode `scrape` e `send-telegram` à mão ou por um agendador externo.
- Foi testado no navegador; falta validar em aparelhos Android e iOS.

## 📦 CI/CD

| Workflow | Quando | O que faz |
|---|---|---|
| `validate.yml` | PR e push | varredura de segredos, instalação, testes e build |
| `deploy.yml` | push na `master` | publica a imagem `ghcr.io/juninmd/evangelho-do-dia` (nginx sem root, porta `8080`) |
| `pages.yml` | push na `master` | publica o site em [juninmd.github.io/evangelho-do-dia](https://juninmd.github.io/evangelho-do-dia/) |
| `security.yml`, `sast.yml` | push na `master` e manual | segredos e análise estática |
| `comments-scan.yml` | comentários e semanal | segredos em issues, PRs e comentários |
| `release-drafter.yml` | PR e push | rascunho da próxima release |

A instância em [evangelho.antonio-code.duckdns.org](https://evangelho.antonio-code.duckdns.org) usa a mesma imagem, com a infraestrutura fora deste repositório.

## 📄 Licença

MIT. Veja [LICENSE](LICENSE). Copyright (c) 2026 Evangelho do Dia.
