
import type {
  GitHubError,
  GitHubFetchResult,
  GitHubRepositoryMetadata,
  GitHubRepositoryResponse,
} from "../types/github";

import type {
  Project,
  ProjectRepository,
} from "../types/project";

// ==================================================
// GitHub API configuration
// ==================================================

const GITHUB_API_BASE_URL = "https://api.github.com";

const GITHUB_API_VERSION = "2022-11-28";

const REQUEST_TIMEOUT = 10000;

const MAX_CONCURRENT_REQUESTS = 3;

// ==================================================
// Repository helpers
// ==================================================

export function getRepositoryKey(
  repository: ProjectRepository,
): string {
  return `${repository.owner}/${repository.name}`.toLowerCase();
}

export function getRepositoryUrl(
  repository: ProjectRepository,
): string {
  return `https://github.com/${encodeURIComponent(
    repository.owner,
  )}/${encodeURIComponent(repository.name)}`;
}

function getRepositoryApiUrl(
  repository: ProjectRepository,
): string {
  return `${GITHUB_API_BASE_URL}/repos/${encodeURIComponent(
    repository.owner,
  )}/${encodeURIComponent(repository.name)}`;
}

// ==================================================
// Runtime response validation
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
  return value === null || typeof value === "string";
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

function isValidDate(
  value: unknown,
): value is string {
  return (
    typeof value === "string" &&
    Number.isFinite(Date.parse(value))
  );
}

function isGitHubRepositoryResponse(
  value: unknown,
): value is GitHubRepositoryResponse {
  if (!isRecord(value)) {
    return false;
  }

  const owner = value.owner;

  if (!isRecord(owner)) {
    return false;
  }

  return (
    isValidCount(value.id) &&
    typeof value.name === "string" &&
    typeof value.full_name === "string" &&

    typeof owner.login === "string" &&
    typeof owner.avatar_url === "string" &&
    typeof owner.html_url === "string" &&

    isNullableString(value.description) &&
    typeof value.html_url === "string" &&
    isNullableString(value.homepage) &&
    isNullableString(value.language) &&

    isValidCount(value.stargazers_count) &&
    isValidCount(value.forks_count) &&
    isValidCount(value.open_issues_count) &&

    isValidDate(value.created_at) &&
    isValidDate(value.updated_at) &&
    isValidDate(value.pushed_at) &&

    typeof value.default_branch === "string" &&

    typeof value.private === "boolean" &&
    typeof value.archived === "boolean" &&
    typeof value.fork === "boolean" &&

    (
      value.topics === undefined ||
      (
        Array.isArray(value.topics) &&
        value.topics.every(
          (topic) => typeof topic === "string",
        )
      )
    )
  );
}

// ==================================================
// Response transformation
// ==================================================

function transformRepositoryResponse(
  response: GitHubRepositoryResponse,
): GitHubRepositoryMetadata {
  return {
    name: response.name,
    fullName: response.full_name,
    owner: response.owner.login,

    url: response.html_url,
    description: response.description,
    homepage: response.homepage,

    language: response.language,

    stars: response.stargazers_count,
    forks: response.forks_count,
    openIssues: response.open_issues_count,

    createdAt: response.created_at,
    updatedAt: response.updated_at,
    pushedAt: response.pushed_at,

    defaultBranch: response.default_branch,
    topics: response.topics ?? [],

    isArchived: response.archived,
    isFork: response.fork,
  };
}

// ==================================================
// Error handling
// ==================================================

function createErrorResult(
  error: GitHubError,
): GitHubFetchResult {
  return {
    metadata: null,
    status: "error",
    source: "unavailable",
    error,
  };
}

function getRetryTime(
  response: Response,
): number | undefined {
  const retryAfter = response.headers.get("retry-after");

  if (retryAfter) {
    const retrySeconds = Number(retryAfter);

    if (
      Number.isFinite(retrySeconds) &&
      retrySeconds >= 0
    ) {
      return Date.now() + retrySeconds * 1000;
    }

    const retryDate = Date.parse(retryAfter);

    if (Number.isFinite(retryDate)) {
      return retryDate;
    }
  }

  const reset = response.headers.get(
    "x-ratelimit-reset",
  );

  if (reset) {
    const resetTimestamp = Number(reset);

    if (
      Number.isFinite(resetTimestamp) &&
      resetTimestamp > 0
    ) {
      return resetTimestamp * 1000;
    }
  }

  return undefined;
}

async function handleHttpError(
  response: Response,
): Promise<GitHubError> {
  const status = response.status;

  const remaining = response.headers.get(
    "x-ratelimit-remaining",
  );

  let responseMessage = "";

  try {
    const body: unknown = await response.json();

    if (
      isRecord(body) &&
      typeof body.message === "string"
    ) {
      responseMessage = body.message;
    }
  } catch {
    // A missing or invalid error body should not
    // prevent normal HTTP error handling.
  }

  const isRateLimited =
    status === 429 ||
    (
      status === 403 &&
      (
        remaining === "0" ||
        response.headers.has("retry-after") ||
        /rate limit/i.test(responseMessage)
      )
    );

  if (isRateLimited) {
    return {
      code: "rate-limited",
      message:
        "GitHub API rate limit reached. Please try again later.",
      status,
      retryAt: getRetryTime(response),
    };
  }

  if (status === 404) {
    return {
      code: "not-found",
      message:
        "The repository could not be found or is not publicly accessible.",
      status,
    };
  }

  if (status === 401 || status === 403) {
    return {
      code: "unauthorized",
      message:
        "Access to this GitHub repository is restricted.",
      status,
    };
  }

  return {
    code: "unknown",
    message: `GitHub returned HTTP status ${status}.`,
    status,
  };
}

// ==================================================
// Single repository request
// ==================================================

export async function fetchGitHubRepository(
  repository: ProjectRepository,
  signal?: AbortSignal,
): Promise<GitHubFetchResult> {
  const controller = new AbortController();

  const abortRequest = () => {
    controller.abort();
  };

  if (signal?.aborted) {
    controller.abort();
  } else {
    signal?.addEventListener(
      "abort",
      abortRequest,
      { once: true },
    );
  }

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(
      getRepositoryApiUrl(repository),
      {
        method: "GET",

        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": GITHUB_API_VERSION,
        },

        signal: controller.signal,
      },
    );

    if (!response.ok) {
      return createErrorResult(
        await handleHttpError(response),
      );
    }

    const data: unknown = await response.json();

    if (!isGitHubRepositoryResponse(data)) {
      return createErrorResult({
        code: "unknown",
        message:
          "GitHub returned an unexpected repository response.",
      });
    }

    return {
      metadata: transformRepositoryResponse(data),
      status: "success",
      source: "live",
      error: null,
    };
  } catch (error: unknown) {
    if (controller.signal.aborted) {
      return createErrorResult({
        code: "network-error",
        message: signal?.aborted
          ? "The GitHub request was cancelled."
          : "The GitHub request timed out.",
      });
    }

    return createErrorResult({
      code: error instanceof TypeError
        ? "network-error"
        : "unknown",

      message:
        "Unable to retrieve GitHub repository information.",
    });
  } finally {
    clearTimeout(timeoutId);

    signal?.removeEventListener(
      "abort",
      abortRequest,
    );
  }
}

// ==================================================
// Multiple repository requests
// ==================================================

export async function fetchGitHubRepositories(
  repositories: ProjectRepository[],
  signal?: AbortSignal,
): Promise<Record<string, GitHubFetchResult>> {
  const uniqueRepositories = [
    ...new Map(
      repositories.map((repository) => [
        getRepositoryKey(repository),
        repository,
      ]),
    ).values(),
  ];

  const results: Record<string, GitHubFetchResult> = {};

  let rateLimitError: GitHubError | null = null;

  for (
    let index = 0;
    index < uniqueRepositories.length;
    index += MAX_CONCURRENT_REQUESTS
  ) {
    const batch = uniqueRepositories.slice(
      index,
      index + MAX_CONCURRENT_REQUESTS,
    );

    if (signal?.aborted || rateLimitError) {
      const error: GitHubError =
        rateLimitError ?? {
          code: "network-error",
          message: "The GitHub request was cancelled.",
        };

      for (const repository of batch) {
        results[getRepositoryKey(repository)] =
          createErrorResult(error);
      }

      continue;
    }

    const batchResults = await Promise.all(
      batch.map(async (repository) => {
        const result = await fetchGitHubRepository(
          repository,
          signal,
        );

        return {
          key: getRepositoryKey(repository),
          result,
        };
      }),
    );

    for (const { key, result } of batchResults) {
      results[key] = result;

      if (result.error?.code === "rate-limited") {
        rateLimitError = result.error;
      }
    }
  }

  return results;
}

// ==================================================
// Portfolio project integration
// ==================================================

export async function fetchProjectRepositories(
  projects: Project[],
  signal?: AbortSignal,
): Promise<Record<string, GitHubFetchResult>> {
  const repositories = projects.map(
    (project) => project.links.repository,
  );

  return fetchGitHubRepositories(
    repositories,
    signal,
  );
}
