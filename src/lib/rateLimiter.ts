import fs from "node:fs";
import path from "node:path";
import os from "node:os";

interface RateRecord {
  timestamps: number[];
}

interface DuplicateRecord {
  hash: string;
  expiresAt: number;
}

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;
const STORE_PATH = path.join(os.tmpdir(), "re-flagship-rate-limits.json");

interface PersistedState {
  ips: Record<string, RateRecord>;
  duplicates: Record<string, DuplicateRecord>;
}

function readStore(): PersistedState {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { ips: {}, duplicates: {} };
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ips: parsed.ips ?? {},
      duplicates: parsed.duplicates ?? {},
    };
  } catch {
    return { ips: {}, duplicates: {} };
  }
}

function writeStore(state: PersistedState): void {
  const temp = `${STORE_PATH}.${process.pid}.tmp`;
  try {
    fs.writeFileSync(temp, JSON.stringify(state), "utf8");
    fs.renameSync(temp, STORE_PATH);
  } catch {
    try {
      fs.writeFileSync(STORE_PATH, JSON.stringify(state), "utf8");
    } catch {
      // Non-fatal fallback if OS tmp is read-only
    }
  }
}

export async function checkDurableRateLimit(
  ip: string,
  fingerprint?: string,
): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  duplicate: boolean;
}> {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  // Optional shared Upstash Redis store when configured in production
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    try {
      const key = `re_rl:${ip}`;
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["ZREMRANGEBYSCORE", key, 0, cutoff],
          ["ZADD", key, now, `${now}-${Math.random()}`],
          ["ZCARD", key],
          ["PEXPIRE", key, WINDOW_MS],
        ]),
      });
      if (res.ok) {
        const json = (await res.json()) as Array<{ result?: number }>;
        const count = Number(json[2]?.result ?? 1);
        return {
          allowed: count <= MAX_REQUESTS,
          remaining: Math.max(0, MAX_REQUESTS - count),
          retryAfterSeconds: Math.ceil(WINDOW_MS / 1000),
          duplicate: false,
        };
      }
    } catch {
      // Fall back cleanly to atomic filesystem-persisted sliding window
    }
  }

  const store = readStore();

  // Prune expired IP entries
  for (const key of Object.keys(store.ips)) {
    const filtered = (store.ips[key]?.timestamps ?? []).filter((t) => t > cutoff);
    if (filtered.length === 0) {
      delete store.ips[key];
    } else {
      store.ips[key] = { timestamps: filtered };
    }
  }

  // Prune expired duplicate guards
  for (const key of Object.keys(store.duplicates)) {
    if ((store.duplicates[key]?.expiresAt ?? 0) <= now) {
      delete store.duplicates[key];
    }
  }

  const current = store.ips[ip]?.timestamps ?? [];
  if (current.length >= MAX_REQUESTS) {
    const oldest = current[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    writeStore(store);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
      duplicate: false,
    };
  }

  if (fingerprint && store.duplicates[fingerprint]) {
    writeStore(store);
    return {
      allowed: false,
      remaining: Math.max(0, MAX_REQUESTS - current.length),
      retryAfterSeconds: 30,
      duplicate: true,
    };
  }

  current.push(now);
  store.ips[ip] = { timestamps: current };
  if (fingerprint) {
    store.duplicates[fingerprint] = { hash: fingerprint, expiresAt: now + 30_000 };
  }
  writeStore(store);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - current.length),
    retryAfterSeconds: 0,
    duplicate: false,
  };
}
