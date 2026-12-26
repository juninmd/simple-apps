# Busca nos favoritos

A aba **Salvos** agora tem um campo de busca para encontrar passagens guardadas
sem percorrer a lista inteira. A filtragem acontece localmente, sem rede e sem
enviar dados para fora do dispositivo.

## Como funciona

- `services/favorites-filter.ts` normaliza o texto (minúsculas, sem acentos e
  com espaços colapsados) e compara todos os termos digitados com título,
  referência, versículo, trecho, data formatada e data ISO.
- Todos os termos precisam aparecer em algum campo. Por exemplo, `natal lucas`
  encontra o Natal do Senhor, enquanto `natal mateus` não retorna nada.
- A busca ignora acentos: `joao` encontra `São João 15, 9-17`.
- A contagem mostra quantas passagens correspondem ao filtro e há um estado
  vazio com botão para limpar a busca.

## Testes

```bash
node --test tests/favorites-filter.test.mjs
```

Cobrem texto vazio, acentos, maiúsculas/minúsculas, vários termos entre campos
diferentes, referência, data, ausência de resultados e campos ausentes.
