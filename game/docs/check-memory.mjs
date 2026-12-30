import { readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import assert from "node:assert/strict";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const names = ["AGENTS.md", "PROJECT.md", "ARCHITECTURE.md", "PROGRESS.md", "TASKS.md", "DECISIONS.md", "BUGS.md", "TESTING.md", "SESSION_HANDOFF.md", "../AGENTS.md"];
let links = 0;
for (const name of names) {
  const text = await readFile(path.resolve(root, name), "utf8");
  assert(text.trim(), name);
  for (const match of text.matchAll(/\[[^\]\n]+\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    assert(!path.isAbsolute(target), `${name}: абсолютная ссылка`);
    const resolved = path.resolve(root, path.dirname(name), decodeURIComponent(target.split("#")[0]));
    assert(resolved.startsWith(path.dirname(root) + path.sep), `${name}: ссылка вне репозитория`);
    await access(resolved);
    links++;
  }
}
const start = await Promise.all(["AGENTS.md", "PROGRESS.md", "TASKS.md"].map(n => readFile(path.join(root, n), "utf8")));
const characters = start.reduce((n, s) => n + Array.from(s).length, 0);
assert(characters <= 16000, "Сократите стартовый контекст до 16000 символов");
console.log(JSON.stringify({ documents: names.length, localLinks: links, startupCharacters: characters }, null, 2));
