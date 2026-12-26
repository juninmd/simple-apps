# Cartão do Evangelho em SVG

Gera um cartão 1080×1350 pronto para redes sociais a partir do Evangelho do dia,
usando a cor litúrgica da data e sem dependências externas.

## Uso

```bash
# Usa o gospel-data.json gerado pelo scraper e a data de hoje
node scripts/generate-share-card.mjs

# Escolhe entrada, data litúrgica e arquivo de saída
node scripts/generate-share-card.mjs \
  --input gospel-data.json \
  --date 2026-12-25 \
  --out cartao-natal.svg
```

Opções:

- `--input`: JSON com `title`, `reference` e `text` (o formato do `gospel-data.json`). `keyVerse` e `source` são opcionais.
- `--date`: data local no formato `YYYY-MM-DD`; define a cor, o tempo litúrgico e o ciclo.
- `--out`: caminho do SVG gerado (padrão `cartao-evangelho-<data>.svg`).
- `--help`: mostra a ajuda.

## Como funciona

- `scripts/generate-share-card.mjs` valida a entrada, calcula a liturgia com
  `getLiturgicalDay` e grava o SVG.
- `services/share-card.ts` faz o layout, a quebra de linhas, a escolha do
  versículo em destaque e o escape XML de todo texto vindo do scraper.
- A saída é SVG autocontido: pode ser aberta no navegador, convertida para PNG
  (`google-chrome --headless --screenshot=cartao.png arquivo.svg`) ou enviada
  diretamente para redes sociais.

## Testes

```bash
node --test tests/share-card.test.mjs
```

Cobrem dimensões e conteúdo do cartão, cor litúrgica, escape contra injeção de
markup, quebra de linha, escolha do versículo, validação de argumentos/entrada e
a execução real do CLI.
