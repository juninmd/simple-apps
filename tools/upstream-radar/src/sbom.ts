import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { inventariar, type Uso } from "./inventory.ts";
import { versaoMinima } from "./vulnerabilidades.ts";

export type Propriedade = { name: string; value: string };

export type ComponenteSbom = {
  type: "library";
  "bom-ref": string;
  name: string;
  version: string;
  purl: string;
  properties: Propriedade[];
};

export type SbomCycloneDx = {
  bomFormat: "CycloneDX";
  specVersion: "1.5";
  version: 1;
  metadata: {
    tools: { vendor: string; name: string }[];
    component: { type: "application"; name: string };
  };
  components: ComponenteSbom[];
};

export type OpcoesSbom = {
  output: string;
  ajuda: boolean;
};

const AJUDA = `Uso: bun src/sbom.ts [opções]

Gera um SBOM CycloneDX 1.5 (JSON) da watchlist local: dependências npm e
GitHub Actions detectadas em WATCH_DIR, com versão mínima da faixa e purl.

Opções:
  --output <arquivo>, -o <arquivo>  salva o SBOM no arquivo (padrão: stdout)
  --help, -h                        mostra esta ajuda

Ambiente:
  WATCH_DIR   raiz dos repos clonados
  WATCH_TOP   quantas dependências mais usadas entram na watchlist
  SCAN_DEPTH  profundidade da varredura`;

/** Versão concreta do componente: piso da faixa npm; ref crua para Actions (o SHA, se fixada por ele). */
export function versaoComponente(uso: Pick<Uso, "tipo" | "versao" | "sha">): string {
  if (uso.tipo === "action") return uso.sha ?? (uso.versao.trim() || "desconhecida");
  return versaoMinima(uso.versao) ?? (uso.versao.trim() || "*");
}

/** Package URL canônico: escopo npm e ref de Action são codificados por segmento. */
export function purlDoUso(uso: Pick<Uso, "tipo" | "nome">, versao: string): string {
  if (uso.tipo === "action") {
    const [owner = "", repo = ""] = uso.nome.split("/");
    const caminho = [owner, repo].filter(Boolean).map(encodeURIComponent).join("/");
    return `pkg:github/${caminho}@${encodeURIComponent(versao)}`;
  }
  let nome: string;
  if (uso.nome.startsWith("@") && uso.nome.includes("/")) {
    const [escopo = "", pacote = ""] = uso.nome.split("/");
    nome = `${encodeURIComponent(escopo)}/${encodeURIComponent(pacote)}`;
  } else {
    nome = encodeURIComponent(uso.nome);
  }
  return `pkg:npm/${nome}@${encodeURIComponent(versao)}`;
}

/** Monta um SBOM CycloneDX determinístico (sem timestamp) a partir da watchlist. */
export function gerarSbom(usos: Uso[] = inventariar()): SbomCycloneDx {
  const ordenados = [...usos].sort((a, b) =>
    a.chave < b.chave ? -1 : a.chave > b.chave ? 1 : 0,
  );
  const vistos = new Set<string>();
  const components: ComponenteSbom[] = [];
  for (const uso of ordenados) {
    if (vistos.has(uso.chave)) continue;
    vistos.add(uso.chave);
    const version = versaoComponente(uso);
    const purl = purlDoUso(uso, version);
    components.push({
      type: "library",
      "bom-ref": purl,
      name: uso.nome,
      version,
      purl,
      properties: [
        { name: "upstream-radar:chave", value: uso.chave },
        {
          name: "upstream-radar:ecosystem",
          value: uso.tipo === "npm" ? "npm" : "github-actions",
        },
        { name: "upstream-radar:declared-version", value: uso.versao },
        { name: "upstream-radar:repos", value: String(uso.repos) },
      ],
    });
  }
  return {
    bomFormat: "CycloneDX",
    specVersion: "1.5",
    version: 1,
    metadata: {
      tools: [{ vendor: "juninmd", name: "upstream-radar" }],
      component: { type: "application", name: "upstream-radar-watchlist" },
    },
    components,
  };
}

export function serializarSbom(sbom: SbomCycloneDx): string {
  return `${JSON.stringify(sbom, null, 2)}\n`;
}

export function parseArgsSbom(argv: string[]): OpcoesSbom {
  const op: OpcoesSbom = { output: "", ajuda: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") op.ajuda = true;
    else if (a === "--output" || a === "-o") {
      const v = argv[++i];
      if (v === undefined) throw new Error(`faltou valor para ${a}`);
      op.output = v;
    } else {
      throw new Error(`opção desconhecida: ${a}`);
    }
  }
  return op;
}

function main(): void {
  let op: OpcoesSbom;
  try {
    op = parseArgsSbom(process.argv.slice(2));
  } catch (err) {
    console.error(`[sbom] ${(err as Error).message}`);
    console.error(AJUDA);
    process.exit(2);
  }
  if (op.ajuda) {
    console.log(AJUDA);
    return;
  }
  const sbom = gerarSbom();
  const texto = serializarSbom(sbom);
  if (op.output) {
    mkdirSync(dirname(op.output), { recursive: true });
    writeFileSync(op.output, texto, "utf8");
    console.log(`[sbom] ${sbom.components.length} componente(s) CycloneDX em ${op.output}`);
  } else {
    process.stdout.write(texto);
  }
}

if (import.meta.main) main();
