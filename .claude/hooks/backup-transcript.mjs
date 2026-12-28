// Stop hook: copies the session transcript to .claude/backup/<session_id>.jsonl.
// Silent: no output, always exits 0, so a failure never blocks the session.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

try {
  const input = JSON.parse(readFileSync(0, "utf8") || "{}");
  const source = input.transcript_path;
  const sessionId = String(input.session_id || "").replace(/[^\w-]/g, "");
  if (source && sessionId) {
    const backupDir = join(dirname(fileURLToPath(import.meta.url)), "..", "backup");
    mkdirSync(backupDir, { recursive: true });
    copyFileSync(source, join(backupDir, `${sessionId}.jsonl`));
  }
} catch {
  // ignore: backup must never interrupt work
}
process.exit(0);
