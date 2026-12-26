# Calendário litúrgico em iCalendar (.ics)

Gera um feed `.ics` (RFC 5545) com o calendário litúrgico do rito romano no Brasil.
Cada dia vira um evento de dia inteiro (`TRANSP:TRANSPARENT`) com tempo litúrgico,
cor, ciclo e celebração, pronto para importar no Google Agenda, Apple Calendário
ou Outlook sem depender de rede ou de serviços externos.

## Uso

```bash
# Um mês (padrão: mês atual)
node scripts/generate-liturgical-ics.mjs --month 2026-12 --out dezembro.ics

# O ano inteiro
node scripts/generate-liturgical-ics.mjs --year 2026 --out calendario-2026.ics
```

Opções:

- `--month YYYY-MM`: gera um mês civil.
- `--year YYYY`: gera de janeiro a dezembro (ano bissexto incluso).
- `--out ARQUIVO`: caminho de saída (padrão: `calendario-liturgico-YYYY-MM.ics` ou `calendario-liturgico-YYYY.ics`).
- `--help`: mostra a ajuda.

`--month` e `--year` são mutuamente exclusivos. O calendário usa a mesma base
litúrgica do app (`services/liturgical-calendar.ts`): Advento, Natal, Quaresma,
Páscoa, Tempo Comum, solenidades brasileiras e ciclo A/B/C.

## Exemplo de evento

```ics
BEGIN:VEVENT
UID:liturgia-2026-12-25@evangelho-do-dia
DTSTAMP:20261201T120000Z
DTSTART;VALUE=DATE:20261225
DTEND;VALUE=DATE:20261226
SUMMARY:Natal do Senhor
DESCRIPTION:Tempo litúrgico: Tempo do Natal\nCor litúrgica: Branco\nCiclo: Ano B / Ímpar\nFonte: Evangelho do Dia
CATEGORIES:Branco
TRANSP:TRANSPARENT
END:VEVENT
```

## Como importar

- **Google Agenda:** Configurações → Importar e exportar → Importar o arquivo `.ics`.
- **Apple Calendário:** Arquivo → Importar, ou abra o `.ics` no app Calendário.
- **Outlook:** Adicionar calendário → Carregar de um arquivo.

## Testes

```bash
npm test
```

`tests/liturgical-calendar-ics.test.mjs` cobre o feed mensal e anual, anos
bissextos, escape de texto (sem injeção de propriedades ou eventos), dobra de
linhas em 75 octetos preservando UTF-8 e a CLI (opções, erros e arquivo gerado).
