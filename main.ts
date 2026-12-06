/* main.ts — hands "The Locked Study" in to make.fun.
 *
 * Copies game/ and screenshots/ from this repository into the output
 * directory, then writes dossier.json with buildDossier from the kit's
 * vendor/makefun-game.ts (unchanged). Outside the grader,
 * MAKEFUN_OUTPUT_DIR stands in for /output.
 *
 * Node 22, standard library only. No network, no randomness, no
 * timestamps anywhere in the output: run it twice and both runs write
 * byte-identical files.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

/* The dossier's text budget, in bytes: 160 KiB, as the competition sets it. */
const DOSSIER_TEXT_MAX_BYTES = 163840;

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

function fail(message: string): never {
  console.error("[locked-study] " + message);
  process.exit(1);
}

function isPlainFile(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

/* Stage one directory tree into the output, entries in sorted order so the
   copy is deterministic. Symlinks are never staged: game/ is plain files. */
function stageTree(sourceDir: string, targetDir: string): number {
  if (!existsSync(sourceDir)) fail("missing directory: " + sourceDir);
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir).sort();
  let staged = 0;
  for (const entry of entries) {
    const source = join(sourceDir, entry);
    const target = join(targetDir, entry);
    const stat = statSync(source, { throwIfNoEntry: false });
    if (!stat) continue;
    if (stat.isSymbolicLink()) continue;
    if (stat.isDirectory()) {
      staged += stageTree(source, target);
    } else if (stat.isFile()) {
      cpSync(source, target);
      staged += 1;
    }
  }
  return staged;
}

async function main(): Promise<void> {
  const gameDir = join(repoRoot, "game");
  const shotsDir = join(repoRoot, "screenshots");
  const indexHtml = join(gameDir, "index.html");
  if (!isPlainFile(indexHtml)) fail("game/index.html is missing");

  /* Start from a clean output so stale files can never leak into an entry. */
  rmSync(join(outDir, "game"), { recursive: true, force: true });
  rmSync(join(outDir, "screenshots"), { recursive: true, force: true });
  rmSync(join(outDir, "dossier.json"), { force: true });
  mkdirSync(outDir, { recursive: true });

  const gameFiles = stageTree(gameDir, join(outDir, "game"));
  const shotFiles = stageTree(shotsDir, join(outDir, "screenshots"));

  /* buildDossier reads the staged trees and returns the dossier bytes
     exactly as the gate rebuilds them; write those bytes untouched. */
  const dossier = await buildDossier(outDir, { text_max_bytes: DOSSIER_TEXT_MAX_BYTES });
  writeFileSync(join(outDir, "dossier.json"), dossier);

  console.log(
    "[locked-study] staged " + gameFiles + " game files, " + shotFiles +
    " screenshots, dossier.json " + dossier.length + " bytes -> " + outDir,
  );
}

main().catch((error: unknown) => {
  console.error("[locked-study] " + (error instanceof Error ? error.message : String(error)));
  process.exit(1);
});
