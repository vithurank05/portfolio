
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { projects } from "../data/projects";

import {
  fetchGitHubRepositories,
  getRepositoryKey,
} from "../services/github";

import {
  cacheRepository,
  cacheRepositoryFailure,
  getCachedRepository,
  getCachedRepositoryFailure,
  getGlobalRateLimitFailure,
  getRepositoryRetryAt,
} from "../utils/githubCache";

import type {
  EnrichedProject,
  GitHubError,
  GitHubFetchResult,
  GitHubProjectsState,
} from "../types/github";

import type {
  Project,
  ProjectRepository,
} from "../types/project";

// ==================================================
// Request deduplication
// ==================================================

type RepositoryResults =
  Record<string, GitHubFetchResult>;

let activeRequest:
  Promise<RepositoryResults> | null = null;

async function requestRepositories(
  repositories: ProjectRepository[],
): Promise<RepositoryResults> {
  // Wait for any existing request to finish.
  if (activeRequest) {
    await activeRequest;
  }

  // Only request repositories that need updating
  // and are not currently under a cooldown.
  const pending = repositories.filter(
    (repository) => {
      const key = getRepositoryKey(repository);

      return (
        !getCachedRepository(key) &&
        !getRepositoryRetryAt(key)
      );
    },
  );

  if (pending.length === 0) {
    return {};
  }

  if (activeRequest) {
    return requestRepositories(pending);
  }

  const request = fetchGitHubRepositories(
    pending,
  ).then((results) => {
    for (const [key, result] of
      Object.entries(results)) {
      if (result.metadata) {
        // Saving successful metadata also clears
        // the repository-specific failure cache.
        cacheRepository(
          key,
          result.metadata,
        );
      } else if (result.error) {
        // Preserve the complete GitHub error.
        cacheRepositoryFailure(
          key,
          result.error,
        );
      }
    }

    return results;
  });

  activeRequest = request;

  try {
    return await request;
  } finally {
    if (activeRequest === request) {
      activeRequest = null;
    }
  }
}

// ==================================================
// Result helpers
// ==================================================

function createIdleResult(): GitHubFetchResult {
  return {
    metadata: null,
    status: "idle",
    source: "unavailable",
    error: null,
  };
}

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

function isRepositoryUnavailable(
  error: GitHubError | null | undefined,
): boolean {
  return (
    error?.code === "not-found" ||
    error?.code === "unauthorized"
  );
}

// ==================================================
// Cached failure resolution
// ==================================================

function getEffectiveRepositoryError(
  key: string,
): GitHubError | null {
  const repositoryFailure =
    getCachedRepositoryFailure(key);

  const globalFailure =
    getGlobalRateLimitFailure();

  // Repository-specific errors take priority.
  // This preserves unavailable repository states.
  const failure =
    repositoryFailure ?? globalFailure;

  if (!failure) {
    return null;
  }

  return {
    ...failure.error,

    retryAt:
      getRepositoryRetryAt(key) ??
      failure.retryAt,
  };
}

// ==================================================
// Cached metadata resolution
// ==================================================

function createCachedResult(
  key: string,
  allowStale = false,
  error: GitHubError | null = null,
): GitHubFetchResult | null {
  if (isRepositoryUnavailable(error)) {
    return null;
  }

  const cached = getCachedRepository(
    key,
    allowStale,
  );

  if (!cached) {
    return null;
  }

  return {
    metadata: cached.metadata,
    status: "success",
    source: "cache",
    error,
  };
}

// ==================================================
// Resolve repository state
// ==================================================

function resolveRepositoryResult(
  key: string,
  liveResult?: GitHubFetchResult,
): GitHubFetchResult {
  // Successful live metadata takes priority.
  if (liveResult?.metadata) {
    return liveResult;
  }

  const cachedError =
    getEffectiveRepositoryError(key);

  const error =
    cachedError ??
    liveResult?.error ??
    null;

  // Never display stale metadata for repositories
  // that are known to be inaccessible.
  if (error && isRepositoryUnavailable(error)) {
    return createErrorResult(error);
  }

  // Fresh cached metadata remains usable even
  // when other requests are rate-limited.
  const freshCache =
    createCachedResult(key);

  if (freshCache) {
    return freshCache;
  }

  // Recover stale metadata when GitHub is
  // temporarily unavailable.
  const staleCache = createCachedResult(
    key,
    true,
    error,
  );

  if (staleCache) {
    return staleCache;
  }

  // Preserve specific error information even
  // when no repository metadata is available.
  if (error) {
    return createErrorResult(error);
  }

  return liveResult ?? createIdleResult();
}

// ==================================================
// Create initial project state
// ==================================================

function createInitialProjects(
  projectList: Project[],
): EnrichedProject[] {
  return projectList.map((project) => {
    const key = getRepositoryKey(
      project.links.repository,
    );

    return {
      ...project,

      github: resolveRepositoryResult(key),
    };
  });
}

// ==================================================
// Load and enrich project data
// ==================================================

async function loadProjects(
  projectList: Project[],
): Promise<EnrichedProject[]> {
  const repositories = projectList.map(
    (project) => project.links.repository,
  );

  // Request management handles cache freshness,
  // cooldowns, and duplicate requests.
  const results =
    await requestRepositories(repositories);

  return projectList.map((project) => {
    const key = getRepositoryKey(
      project.links.repository,
    );

    return {
      ...project,

      github: resolveRepositoryResult(
        key,
        results[key],
      ),
    };
  });
}

// ==================================================
// Collect project-level errors
// ==================================================

function collectErrors(
  projectList: EnrichedProject[],
): Record<string, GitHubError> {
  const errors: Record<string, GitHubError> = {};

  for (const project of projectList) {
    if (project.github.error) {
      errors[project.id] = project.github.error;
    }
  }

  return errors;
}

// ==================================================
// Public hook interface
// ==================================================

interface UseGitHubProjectsResult
  extends GitHubProjectsState {
  refresh: () => Promise<void>;
}

// ==================================================
// React hook
// ==================================================

export function useGitHubProjects():
  UseGitHubProjectsResult {
  const [state, setState] =
    useState<GitHubProjectsState>(() => {
      const initialProjects =
        createInitialProjects(projects);

      return {
        projects: initialProjects,
        isLoading: true,
        isRefreshing: false,
        errors: collectErrors(initialProjects),
      };
    });

  const mountedRef = useRef(false);

  const requestIdRef = useRef(0);

  // ==================================================
  // Asynchronous project loading
  // ==================================================

  const load = useCallback((): Promise<void> => {
    const requestId =
      ++requestIdRef.current;

    return loadProjects(projects)
      .then((enrichedProjects) => {
        if (
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return;
        }

        setState({
          projects: enrichedProjects,
          isLoading: false,
          isRefreshing: false,
          errors: collectErrors(
            enrichedProjects,
          ),
        });
      })
      .catch(() => {
        if (
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return;
        }

        // Preserve curated project content and
        // recover any available cached metadata.
        const fallbackProjects =
          createInitialProjects(projects);

        setState({
          projects: fallbackProjects,
          isLoading: false,
          isRefreshing: false,
          errors: collectErrors(
            fallbackProjects,
          ),
        });
      });
  }, []);

  // ==================================================
  // Initial loading and lifecycle management
  // ==================================================

  useEffect(() => {
    mountedRef.current = true;

    void load();

    return () => {
      mountedRef.current = false;

      requestIdRef.current += 1;
    };
  }, [load]);

  // ==================================================
  // Manual refresh
  // ==================================================

  const refresh = useCallback(async () => {
    if (!mountedRef.current) {
      return;
    }

    setState((previous) => ({
      ...previous,
      isLoading: false,
      isRefreshing: true,
    }));

    await load();
  }, [load]);

  // ==================================================
  // Public hook result
  // ==================================================

  return {
    ...state,
    refresh,
  };
}
