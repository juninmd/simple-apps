import { describe, expect, it } from "bun:test";
import { classificarComRisco, linhaRisco, normalizarAnalise } from "../src/digest.ts";

describe("normalizarAnalise", () => {
  it("não quebra com campos de tipo errado vindos da IA", () => {
    const a = normalizarAnalise({ resumo: ["x"], impacto: 3, acao: "agir_agora" }, "v1.2.0");
    expect(a).toEqual({ resumo: "v1.2.0", impacto: "sem leitura da IA — confira as notas.", acao: "agir_agora" });
  });

  it("aceita resposta nula ou que não é objeto", () => {
    expect(normalizarAnalise(null, "n").acao).toBe("agendar");
    expect(normalizarAnalise("texto solto", "n").resumo).toBe("n");
  });

  it("mantém os textos válidos aparados e recusa ação desconhecida", () => {
    const a = normalizarAnalise({ resumo: "  ok  ", impacto: " faça X ", acao: "deletar" }, "n");
    expect(a).toEqual({ resumo: "ok", impacto: "faça X", acao: "agendar" });
  });
});

describe("classificarComRisco", () => {
  const uso = { chave: "npm:hono", tipo: "npm" as const, nome: "hono", repos: 2, versao: "^4.0.0" };
  const base = { resumo: "ok", impacto: "ok", acao: "ignorar" as const };

  it("promove para agir_agora quando as notas têm correção de segurança", () => {
    const { acao, risco } = classificarComRisco(
      { uso, tag: "v4.7.0", corpo: "## Security\n- fixes CVE-2026-9999" },
      base,
    );
    expect(acao).toBe("agir_agora");
    expect(risco.severidade).toBe("alta");
    expect(risco.achados.seguranca).toEqual(["fixes CVE-2026-9999"]);
  });

  it("promove para agir_agora quando as notas têm breaking change", () => {
    const { acao, risco } = classificarComRisco(
      { uso, tag: "v4.7.0", corpo: "## Breaking Changes\n- remove old API" },
      { ...base, acao: "agendar" },
    );
    expect(acao).toBe("agir_agora");
    expect(risco.achados.breaking).toEqual(["remove old API"]);
  });

  it("mantém a decisão da IA quando o risco local não manda agir", () => {
    const { acao, risco } = classificarComRisco(
      { uso, tag: "v4.0.1", corpo: "- fix typo in docs" },
      { ...base, acao: "ignorar" },
    );
    expect(acao).toBe("ignorar");
    expect(risco.severidade).toBe("baixa");
  });
});

describe("linhaRisco", () => {
  it("resume score, severidade e contagem de achados", () => {
    const av = classificarComRisco(
      {
        uso: { chave: "npm:hono", tipo: "npm", nome: "hono", repos: 1, versao: "^4.0.0" },
        tag: "v5.0.0",
        corpo: "## Breaking Changes\n- remove old API\n## Security\n- fixes CVE-2026-1",
      },
      { resumo: "ok", impacto: "ok", acao: "agendar" },
    ).risco;
    const linha = linhaRisco(av);
    expect(linha).toContain(`risco ${av.score}/100 (${av.severidade})`);
    expect(linha).toContain("1 breaking");
    expect(linha).toContain("1 segurança");
  });
});
