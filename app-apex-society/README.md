<div align="center">

# 🏔️ ApexSociety (Mobile)

**O app definitivo para entusiastas de carros e corridas underground, inspirado no FIRST2.**<br/>
Marque corridas de rua, eventos de carro e encontros automotivos, crie sua equipe e veja alertas de blitz, radar e acidentes (hoje locais, sem fonte em tempo real; ver [Limitações](#-limitações)).

[![Expo](https://img.shields.io/badge/Expo-58.x-000000?logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![GitHub Pages Status](https://github.com/juninmd/ApexSociety/actions/workflows/deploy.yml/badge.svg)](https://juninmd.github.io/ApexSociety/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Status: Active](https://img.shields.io/badge/Status-Active-brightgreen.svg)

<br/>

<img src=".github/assets/screenshots/map.png" alt="Tela Mapa do ApexSociety com os botões de alerta Blitz, Radar e Acidente e a barra de abas" width="240" />
<img src=".github/assets/screenshots/events.png" alt="Lista de eventos com um encontro de rua e uma corrida noturna, cada um com botões de check-in e participar" width="240" />
<img src=".github/assets/screenshots/drive-mode.png" alt="Modo direção com aviso de chuva, assistente e velocímetro" width="240" />

[Versão web](https://juninmd.github.io/ApexSociety/) · [Tour](#-tour) · [Como rodar](#-como-rodar) · [Como funciona](#-como-funciona) · [Roadmap](ROADMAP.md)

</div>

## 🌐 Live Web Version (Visualização Automática)

O aplicativo é publicado na web via **GitHub Pages** para facilitar a visualização de encontros e equipes diretamente pelo navegador, sem necessidade de instalação!

- **[🚀 Acessar Versão Web](https://juninmd.github.io/ApexSociety/)**

_O deploy é atualizado automaticamente a cada push na branch `main`._

## ✨ Recursos

- **Eventos**: lista de encontros e corridas, com clima, risco, prêmio, check-in por localização e criação de evento.
- **Equipes**: lista, criação e desafio entre equipes, com aposta de reputação.
- **Modo direção**: velocímetro, avisos de blitz, radar e acidente, rádio e conversa do comboio.
- **Garagem e perfil**: carros, simulador de preparação, reputação e passe VIP.
- **Mapa** (app nativo): eventos, territórios e alertas com `react-native-maps`.

O que é simulado está em [Limitações](#-limitações).

## 📸 Tour

Capturas da versão web (viewport 420x900) com os dados fictícios do próprio app.

<table>
  <tr>
    <td align="center" width="50%">
      <img src=".github/assets/screenshots/map.png" alt="Aba Mapa com o título Corridas underground e encontros de carros e os botões Blitz, Radar e Acidente" width="300" /><br/>
      <b>Mapa</b><br/>
      Botões de alerta Blitz, Radar e Acidente e o botão Offline Map (simulado).
    </td>
    <td align="center" width="50%">
      <img src=".github/assets/screenshots/events.png" alt="Aba Eventos com o encontro de rua Zona Sul e a corrida noturna Interlagos" width="300" /><br/>
      <b>Eventos</b><br/>
      Encontros e corridas com clima, risco, prêmio e check-in por geofence.
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src=".github/assets/screenshots/crews.png" alt="Aba Equipes listando Os Corredores e Night Runners BR com o botão Criar equipe" width="300" /><br/>
      <b>Equipes</b><br/>
      Lista de equipes e criação de nova equipe.
    </td>
    <td align="center" width="50%">
      <img src=".github/assets/screenshots/profile.png" alt="Aba Perfil com seguidores, reputação e a garagem de carros" width="300" /><br/>
      <b>Perfil</b><br/>
      Estatísticas, reputação e garagem.
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src=".github/assets/screenshots/drive-mode.png" alt="Modo direção com aviso de pista molhada, dica do assistente e velocímetro" width="300" /><br/>
      <b>Modo direção</b><br/>
      Velocidade e clima simulados.
    </td>
  </tr>
</table>

<details>
<summary>Tela de login</summary>

<img src=".github/assets/screenshots/login.png" alt="Tela de login com campos de usuário e senha e o botão Entrar" width="300" />

</details>

## 🛠️ Tecnologias

- **Framework**: Expo 58 (React Native 0.88)
- **Visual**: gradientes, SVG e fontes Oswald e Roboto
- **Navegação**: React Navigation 7
- **Mapas**: React Native Maps
- **Estado**: React Context / Hooks

## 🧩 Como funciona

`App.tsx` empilha os providers de contexto e monta o `AppNavigator`, que mostra Login/Signup até o `AuthContext` autenticar um usuário de `src/data/mock.ts`.

```mermaid
flowchart LR
    A[App.tsx<br/>providers de contexto] --> B[AppNavigator.tsx]
    B -->|não autenticado| C[LoginScreen / SignupScreen]
    C -->|login| D[AuthContext.tsx]
    D -->|usuário de MOCK_USERS ou conta criada| B
    B -->|autenticado| E[TabNavigator.tsx]
    E --> F[Map] & G[Events] & H[Menu] & I[Crews] & J[Profile]
    B -->|autenticado| K[CreateEvent, CreateCrew, DriveMode, BlackMarket...]
    G --> L[EventContext.tsx]
```

## 🚀 Como rodar

Precisa de Node.js 24 (a versão usada na publicação) e pnpm 10. Para o app nativo, Expo Go ou um emulador.

```bash
# Instala as dependências
pnpm install

# Abre o servidor de desenvolvimento do Expo
pnpm start

# Android e iOS
pnpm android
pnpm ios
```

Na tela de login use `DriftKingBR` ou `SpeedDemon`. Ou crie uma conta na tela de cadastro: ela vale até recarregar a página. O login só confere o nome de usuário; não há backend e a senha não é guardada nem validada.

## 🧰 Desenvolver

```bash
pnpm install        # instala as dependências (pnpm 10)
pnpm start          # servidor de desenvolvimento do Expo
pnpm web            # versão web local (expo start --web)
pnpm type-check     # tsc --noEmit
pnpm lint           # eslint .
pnpm test           # jest
pnpm test:ci        # jest --ci --coverage
pnpm build:web      # exporta a versão web para dist/
pnpm test:e2e       # build web + Playwright em e2e/run-e2e.mjs, salva capturas em e2e/screenshots/
```

Variáveis de ambiente opcionais, lidas apenas pelos scripts de build:

| Nome                              | Propósito                                                               | Padrão                                      | Exemplo               |
| --------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------- | --------------------- |
| `GH_PAGES`                        | Usa `/ApexSociety` como base da web (`app.config.ts`, `build:gh-pages`) | vazio (base `/`)                            | `GH_PAGES=true`       |
| `PUBLIC_URL` / `URL` / `HOMEPAGE` | URL pública usada em sitemap, `security.txt` e metadados HTML           | `homepage` de `src/constants/metadata.json` | `https://exemplo.com` |

## 🤝 Contribuir

Rode `scripts/validate.sh` antes de abrir um PR: ele instala, passa o lint, confere os tipos e roda os testes. As regras do projeto (até 150 linhas por arquivo, props com interface, sem `any`) estão em [AGENTS.md](AGENTS.md). Falhas de segurança: veja [SECURITY.md](SECURITY.md).

## 🚧 Limitações

- Os dados (usuários, eventos, equipes, garagem) vêm de mocks em `src/data/`; não há backend nem persistência: eventos e equipes criados no app somem ao recarregar.
- A versão web mostra uma tela de apresentação na aba Mapa (`MapScreen.web.tsx`); o mapa interativo com `react-native-maps` é do app nativo.
- O login é só em memória (`AuthContext`): recarregar a página ou abrir um deep-link volta para a tela de login. O `e2e/run-e2e.mjs` autentica na tela inicial e depois navega pelas abas.
- Não há chamadas de rede em `src/`: os alertas de blitz, radar e acidente ficam em estado local (`HazardContext`), sem fonte em tempo real.
- São simulados: a velocidade do modo direção (`src/hooks/useDriveTracking.ts`), o clima (`src/hooks/useWeather.ts`) e a oscilação de presença nos eventos (`src/context/EventContext.tsx`).

## 📄 Licença

MIT, conforme o campo `license` de `package.json` e o arquivo [LICENSE](LICENSE).

---

_"Reach the peak of mobile excellence."_
