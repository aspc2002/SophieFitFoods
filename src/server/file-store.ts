import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Saves form entries to the .data folder. Meant for local testing, or a server you run yourself
 * with a permanent disk. Don't use it on Vercel or similar hosts: their disks are wiped.
 */
const DIR = path.join(process.cwd(), ".data");
let queue: Promise<unknown> = Promise.resolve();

/** Runs one job at a time so two signups can't write over each other. */
export function inOrder<T>(job: () => Promise<T>): Promise<T> {
  const next = queue.then(job, job);
  queue = next.catch(() => undefined);
  return next;
}

export async function readRecords<T>(name: string): Promise<T[]> {
  try {
    const text = await readFile(path.join(DIR, `${name}.jsonl`), "utf8");
    return text.split("\n").filter(Boolean).map((l) => JSON.parse(l) as T);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

export async function addRecord(name: string, record: object) {
  await mkdir(DIR, { recursive: true, mode: 0o700 });
  await appendFile(path.join(DIR, `${name}.jsonl`), JSON.stringify(record) + "\n", { mode: 0o600 });
}
