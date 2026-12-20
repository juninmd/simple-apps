# Contribuindo para Gintama Genius

Obrigado pelo interesse em contribuir! 🎉

## Código de Conduta

Seja respeitoso e construtivo. Lembre-se: "Zura ja nai, Katsura da!"

## Pipeline CI/CD

### Quality Gates (Obrigatórios)

Todos os comandos rodam em `tools/gintama-genius/gintama-genius-web/` (Node.js 22+, pnpm 9+):

1. **Linting**: `pnpm lint` deve passar sem erros
2. **TypeScript**: `pnpm exec tsc --noEmit` deve passar
3. **Testes**: `pnpm exec vitest run` deve passar (meta de cobertura: >= 80% em `vite.config.ts`)
4. **Build**: `pnpm build` deve compilar com sucesso

### Fluxo de Trabalho

```
feature/foo → main (PR) → merge
```

1. Crie uma branch a partir de `main`
2. Implemente a funcionalidade com testes
3. Abra um Pull Request para `main`
4. Após aprovação e checks verdes, faça merge em `main`
5. O workflow path-filtered da raiz valida lint, testes e build do app web

## Requisitos de Código

### Testes

- Meta de cobertura: 80% em linhas, branches e funções (limiares em `vite.config.ts`)
- Testes unitários para toda lógica de negócio
- Testes de componentes para UI crítica
- Testes de hooks para estado e efeitos

### Estilo

- TypeScript estrito (strict mode)
- 2 espaços para indentação
- 120 caracteres por linha
- Nomes descritivos em português/inglês
- Sem console.log em produção

### Commits

Siga [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: adicionar modo hardcore
fix: corrigir contagem de streak
chore: atualizar dependências
test: adicionar testes para useGameScore
docs: atualizar README com badges
```

## Review

Todos os PRs passam por:
- Revisão de código automatizada (ESLint, TypeScript)
- Testes em CI
- Revisão manual de ao menos 1 mantenedor
