# Arquitetura: limites e próximos passos

O diagrama do que existe hoje está no [README](../README.md#️-como-funciona). Este documento registra o que falta e por quê.

## Limites atuais

1. **Duas fontes de texto.** O app mostra três leituras fixas de `services/gospel-service.ts`; o Telegram usa o que `scripts/scrape-gospel.js` baixa. Os dois podem mostrar leituras diferentes no mesmo dia.
2. **HTML de terceiros.** O scraper depende das classes CSS do site da Canção Nova. Ele recusa página sem referência, sem texto ou com menos de 200 caracteres, então uma mudança no site gera erro, não uma mensagem errada.
3. **`App.tsx` concentra estado.** Preferências, áudio, favoritos e carregamento vivem no componente raiz.

## Próximos passos

1. Decidir a fonte oficial do texto diário, com licença de uso da tradução.
2. Fazer app e Telegram lerem o mesmo JSON por data, com um contrato único de `Gospel`.
3. Extrair de `App.tsx` os hooks de leitura, preferências e narração.
4. Agendar o envio ao Telegram, quando os seletores estiverem conferidos contra o site real.
