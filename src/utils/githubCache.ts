
import type {
  GitHubCache,
  GitHubCacheEntry,
  GitHubError,
  GitHubErrorCode,
  GitHubRepositoryMetadata,
} from "../types/github";

// ==================================================
// Cache configuration
// ==================================================

export const GITHUB_CACHE_KEY =
  "portfolio-github-cache-v1";

export const CACHE_TTL = 60 * 60 * 1000;

export const MAX_STALE_AGE =
  7 * 24 * 60 * 60 * 1000;

const FAILURE_CACHE_KEY =
  "portfolio-github-failures-v2";

const LEGACY_FAILURE_CACHE_KEY =
  "portfolio-github-failures-v1";

const GLOBAL_RATE_LIMIT_KEY =
  "__global_rate_limit__";

export const FAILURE_COOLDOWN =
  15 * 60 * 1000;

// ==================================================
// Failure cache types
// ==================================================

interface RepositoryFailureEntry {
  error: GitHubError;
  retryAt: number;
}

type FailureCache = Record<
  string,
  RepositoryFailureEntry
>;

let memoryCache: GitHubCache = {};

let memoryFailures: FailureCache = {};

// ==================================================
// Runtime validation
// ==================================================

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isNullableString(
  value: unknown,
): value is string | null {
  return (
    value === null ||
    typeof value === "string"
  );
}

function isValidCount(
  value: unknown,
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0
  );
}

function isValidTimestamp(
  value: unknown,
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0
  );
}

function isValidDate(
  value: unknown,
): value is string {
  return (
    typeof value === "string" &&
    Number.isFinite(Date.parse(value))
  );
}

function isValidErrorCode(
  value: unknown,
): value is GitHubErrorCode {
  return (
    value === "not-found" ||
    value === "rate-limited" ||
    value === "network-error" ||
    value === "unauthorized" ||
    value === "unknown"
  );
}

function isValidGitHubError(
  value: unknown,
): value is GitHubError {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isValidErrorCode(value.code) &&
    typeof value.message === "string" &&

    (
      value.status === undefined ||
      (
        isValidCount(value.status) &&
        value.status >= 100 &&
        value.status <= 599
      )
    ) &&

    (
      value.retryAt === undefined ||
      isValidTimestamp(value.retryAt)
    )
  );
}

function isValidFailureEntry(
  value: unknown,
): value is RepositoryFailureEntry {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isValidGitHubError(value.error) &&
    isValidTimestamp(value.retryAt)
  );
}

function isValidMetadata(
  value: unknown,
): value is GitHubRepositoryMetadata {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === "string" &&
    typeof value.fullName === "string" &&
    typeof value.owner === "string" &&
    typeof value.url === "string" &&

    isNullableString(value.description) &&
    isNullableString(value.homepage) &&
    isNullableString(value.language) &&

    isValidCount(value.stars) &&
    isValidCount(value.forks) &&
    isValidCount(value.openIssues) &&

    isValidDate(value.createdAt) &&
    isValidDate(value.updatedAt) &&
    isValidDate(value.pushedAt) &&

    typeof value.defaultBranch === "string" &&

    Array.isArray(value.topics) &&
    value.topics.every(
      (topic) => typeof topic === "string",
    ) &&

    typeof value.isArchived === "boolean" &&
    typeof value.isFork === "boolean"
  );
}

function isValidCacheEntry(
  value: unknown,
): value is GitHubCacheEntry {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isValidMetadata(value.metadata) &&
    isValidTimestamp(value.cachedAt) &&
    isValidTimestamp(value.expiresAt) &&
    value.expiresAt >= value.cachedAt
  );
}

// ==================================================
// Read and validate repository cache
// ==================================================

export function readGitHubCache(): GitHubCache {
  const cache: GitHubCache = {
    ...memoryCache,
  };

  try {
    const storedCache =
      localStorage.getItem(GITHUB_CACHE_KEY);

    if (storedCache) {
      const parsed: unknown =
        JSON.parse(storedCache);

      if (isRecord(parsed)) {
        for (const [key, entry] of
          Object.entries(parsed)) {
          const normalizedKey =
            key.toLowerCase();

          if (
            isValidCacheEntry(entry) &&
            (
              !cache[normalizedKey] ||
              entry.cachedAt >
                cache[normalizedKey].cachedAt
            )
          ) {
            cache[normalizedKey] = entry;
          }
        }
      }
    }
  } catch {
    // Continue using in-memory data if storage
    // is unavailable or contains invalid JSON.
  }

  const now = Date.now();

  for (const [key, entry] of
    Object.entries(cache)) {
    if (
      entry.cachedAt > now ||
      now - entry.cachedAt > MAX_STALE_AGE
    ) {
      delete cache[key];
    }
  }

  memoryCache = cache;

  return cache;
}

// ==================================================
// Persist repository cache
// ==================================================

function writeGitHubCache(
  cache: GitHubCache,
): void {
  memoryCache = cache;

  try {
    localStorage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify(cache),
    );
  } catch {
    // Storage failure should not break the app.
  }
}

// ==================================================
// Retrieve cached repository metadata
// ==================================================

export function getCachedRepository(
  key: string,
  allowStale = false,
): GitHubCacheEntry | null {
  const failure =
    getCachedRepositoryFailure(key);

  if (
    failure?.error.code === "not-found" ||
    failure?.error.code === "unauthorized"
  ) {
    return null;
  }

  const cache = readGitHubCache();

  const entry = cache[key.toLowerCase()];

  if (!entry) {
    return null;
  }

  if (
    !allowStale &&
    entry.expiresAt <= Date.now()
  ) {
    return null;
  }

  return entry;
}

// ==================================================
// Save repository metadata
// ==================================================

export function cacheRepository(
  key: string,
  metadata: GitHubRepositoryMetadata,
): void {
  const cache = readGitHubCache();

  const now = Date.now();

  cache[key.toLowerCase()] = {
    metadata,
    cachedAt: now,
    expiresAt: now + CACHE_TTL,
  };

  writeGitHubCache(cache);

  clearRepositoryFailure(key);
}

// ==================================================
// Remove repository metadata
// ==================================================

export function removeCachedRepository(
  key: string,
): void {
  const cache = readGitHubCache();

  delete cache[key.toLowerCase()];

  writeGitHubCache(cache);
}

// ==================================================
// Read failure cache
// ==================================================

function readFailureCache(): FailureCache {
  const failures: FailureCache = {
    ...memoryFailures,
  };

  try {
    const stored =
      localStorage.getItem(FAILURE_CACHE_KEY);

    if (stored) {
      const parsed: unknown = JSON.parse(stored);

      if (isRecord(parsed)) {
        for (const [key, value] of
          Object.entries(parsed)) {
          const normalizedKey =
            key.toLowerCase();

          if (
            isValidFailureEntry(value) &&
            (
              !failures[normalizedKey] ||
              value.retryAt >
                failures[normalizedKey].retryAt
            )
          ) {
            failures[normalizedKey] = value;
          }
        }
      }
    }
  } catch {
    // Continue using in-memory cooldown data.
  }

  const now = Date.now();

  for (const [key, entry] of
    Object.entries(failures)) {
    if (entry.retryAt <= now) {
      delete failures[key];
    }
  }

  memoryFailures = failures;

  return failures;
}

// ==================================================
// Persist failure cache
// ==================================================

function writeFailureCache(
  failures: FailureCache,
): void {
  memoryFailures = failures;

  try {
    localStorage.setItem(
      FAILURE_CACHE_KEY,
      JSON.stringify(failures),
    );

    localStorage.removeItem(
      LEGACY_FAILURE_CACHE_KEY,
    );
  } catch {
    // Continue without persistent storage.
  }
}

// ==================================================
// Retrieve repository-specific failure
// ==================================================

export function getCachedRepositoryFailure(
  key: string,
): RepositoryFailureEntry | null {
  const failures = readFailureCache();

  return failures[key.toLowerCase()] ?? null;
}

// ==================================================
// Global rate-limit cooldown
// ==================================================

export function getGlobalRateLimitFailure():
  RepositoryFailureEntry | null {
  const failures = readFailureCache();

  return failures[GLOBAL_RATE_LIMIT_KEY] ?? null;
}

export function getGlobalRateLimitRetryAt():
  number | null {
  return (
    getGlobalRateLimitFailure()?.retryAt ??
    null
  );
}

// ==================================================
// Retrieve effective repository cooldown
// ==================================================

export function getRepositoryRetryAt(
  key: string,
): number | null {
  const repositoryRetryAt =
    getCachedRepositoryFailure(key)?.retryAt ??
    0;

  const globalRetryAt =
    getGlobalRateLimitRetryAt() ?? 0;

  const retryAt = Math.max(
    repositoryRetryAt,
    globalRetryAt,
  );

  return retryAt > Date.now()
    ? retryAt
    : null;
}

// ==================================================
// Save repository failure
// ==================================================

export function cacheRepositoryFailure(
  key: string,
  errorOrRetryAt?: GitHubError | number,
): void {
  const failures = readFailureCache();

  const normalizedKey = key.toLowerCase();

  const now = Date.now();

  // Maintain compatibility with the existing
  // timestamp-based request management hook.
  const error: GitHubError =
    typeof errorOrRetryAt === "object"
      ? errorOrRetryAt
      : {
          code: "unknown",
          message:
            "Repository metadata is temporarily unavailable.",
          retryAt: errorOrRetryAt,
        };

  const suppliedRetryAt =
    isValidTimestamp(error.retryAt)
      ? error.retryAt
      : 0;

  const retryAt = Math.max(
    now + FAILURE_COOLDOWN,
    suppliedRetryAt,
  );

  const entry: RepositoryFailureEntry = {
    error: {
      ...error,
      retryAt,
    },
    retryAt,
  };

  failures[normalizedKey] = entry;

  // Rate limits affect requests across repositories.
  if (error.code === "rate-limited") {
    const existingGlobalFailure =
      failures[GLOBAL_RATE_LIMIT_KEY];

    if (
      !existingGlobalFailure ||
      retryAt > existingGlobalFailure.retryAt
    ) {
      failures[GLOBAL_RATE_LIMIT_KEY] = entry;
    }
  }

  writeFailureCache(failures);

  // Do not continue displaying cached metadata
  // for repositories that cannot be accessed.
  if (
    error.code === "not-found" ||
    error.code === "unauthorized"
  ) {
    removeCachedRepository(normalizedKey);
  }
}

// ==================================================
// Clear repository-specific failure
// ==================================================

export function clearRepositoryFailure(
  key: string,
): void {
  const failures = readFailureCache();

  delete failures[key.toLowerCase()];

  writeFailureCache(failures);
}

// ==================================================
// Cache maintenance
// ==================================================

export function clearGitHubCache(): void {
  memoryCache = {};
  memoryFailures = {};

  try {
    localStorage.removeItem(GITHUB_CACHE_KEY);

    localStorage.removeItem(FAILURE_CACHE_KEY);

    localStorage.removeItem(
      LEGACY_FAILURE_CACHE_KEY,
    );
  } catch {
    // In-memory cache has already been cleared.
  }
}

// ==================================================
// Cache statistics
// ==================================================

export function getGitHubCacheStatistics() {
  const cache = readGitHubCache();

  const entries = Object.values(cache);

  const failures = readFailureCache();

  const now = Date.now();

  return {
    total: entries.length,

    fresh: entries.filter(
      (entry) => entry.expiresAt > now,
    ).length,

    stale: entries.filter(
      (entry) => entry.expiresAt <= now,
    ).length,

    cooldowns: Object.keys(failures).filter(
      (key) => key !== GLOBAL_RATE_LIMIT_KEY,
    ).length,

    globalRateLimited:
      Boolean(failures[GLOBAL_RATE_LIMIT_KEY]),

    globalRetryAt:
      failures[GLOBAL_RATE_LIMIT_KEY]?.retryAt ??
      null,
  };
}
