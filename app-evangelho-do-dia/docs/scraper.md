# Guia de Customização do Scraper

## Atualizando Seletores CSS

O site da Canção Nova pode mudar sua estrutura HTML ao longo do tempo. Este guia ajuda a atualizar os seletores CSS no arquivo `scripts/scrape-gospel.js`.

## Como Identificar Seletores

1. **Abra o site no navegador**: https://liturgia.cancaonova.com/pb/

2. **Abra o DevTools**: 
   - Chrome/Edge: F12 ou Ctrl+Shift+I
   - Firefox: F12 ou Ctrl+Shift+C

3. **Inspecione os elementos**:
   - Use a ferramenta de seleção (ícone de seta no DevTools)
   - Clique no elemento que deseja extrair
   - Observe a estrutura HTML no DevTools

4. **Identifique o seletor CSS**:
   - Classes: `.nome-da-classe`
   - IDs: `#id-do-elemento`
   - Tags: `div`, `p`, `h1`, etc.
   - Combinados: `.container .evangelho-texto`

## Seletores usados hoje

```javascript
// Título do evangelho
const title = compactText(selectText('.liturgia-title', root));

// Referência bíblica (ex: João 3, 16-21)
const reference = compactText(selectText('.evangelho-referencia', root));

// Texto do evangelho (junta os <p> com uma linha em branco entre eles)
const text = extractParagraphs(root, '.evangelho-texto');

// Reflexão
const reflection = extractParagraphs(root, '.reflexao');
```

## Testando Seletores

Use o console do DevTools para testar:

```javascript
document.querySelector('.evangelho-texto').textContent
```

## Atualizando o Código

Edite `scripts/scrape-gospel.js` na seção de extração:

```javascript
// ANTES
const title = compactText(selectText('.liturgia-title', root));

// DEPOIS (com o seletor correto)
const title = compactText(selectText('.novo-seletor-titulo', root));
```

## Debugging

Se o scraper não funcionar:

1. Adicione logs para ver o HTML:
```javascript
console.log('HTML:', html.substring(0, 500));
```

2. Teste seletores individuais:
```javascript
console.log('Title elements:', selectAll('.liturgia-title', root).length);
console.log('Title text:', selectText('.liturgia-title', root));
```

3. Verifique se o site usa JavaScript para carregar o conteúdo. Se usar, `axios` não basta: será preciso abrir a página em um navegador automatizado.

## Antes de abrir o PR

- Rode `pnpm scrape` e leia o `gospel-data.json` inteiro.
- Atualize o HTML de exemplo em `tests/scripts.test.js` com as novas classes e rode `pnpm test`.
- `CANCAO_NOVA_URL` aponta o scraper para outra página, útil para testar com um HTML salvo.
