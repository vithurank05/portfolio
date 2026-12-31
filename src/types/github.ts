
import type { Project } from "./project";

// Basic information about a GitHub repository owner.
export interface GitHubRepositoryOwner {
  login: string;
  avatar_url: string;
  html_url: string;
}

// Relevant fields returned by the GitHub REST API.
export interface GitHubRepositoryResponse {
  id: number;
  name: string;
  full_name: string;

  owner: GitHubRepositoryOwner;

  description: string | null;
  html_url: string;
  homepage: string | null;

  language: string | null;

  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;

  created_at: string;
  updated_at: string;
  pushed_at: string;

  default_branch: string;

  private: boolean;
  archived: boolean;
  fork: boolean;

  topics?: string[];
}

// Simplified repository metadata used by the portfolio.
export interface GitHubRepositoryMetadata {
  name: string;
  fullName: string;
  owner: string;

  url: string;
  description: string | null;
  homepage: string | null;

  language: string | null;

  stars: number;
  forks: number;
  openIssues: number;

  createdAt: string;
  updatedAt: string;
  pushedAt: string;

  defaultBranch: string;
  topics: string[];

  isArchived: boolean;
  isFork: boolean;
}

// Tracks the availability of repository information.
export type GitHubFetchStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";

// Identifies where repository metadata was obtained.
export type GitHubDataSource =
  | "live"
  | "cache"
  | "unavailable";

// Represents repository retrieval errors.
export type GitHubErrorCode =
  | "not-found"
  | "rate-limited"
  | "network-error"
  | "unauthorized"
  | "unknown";

// Structured error information.
export interface GitHubError {
  code: GitHubErrorCode;
  message: string;
  status?: number;
  retryAt?: number;
}

// Represents the result of retrieving repository metadata.
export interface GitHubFetchResult {
  metadata: GitHubRepositoryMetadata | null;
  status: GitHubFetchStatus;
  source: GitHubDataSource;
  error: GitHubError | null;
}

// Stores repository metadata for future reuse.
export interface GitHubCacheEntry {
  metadata: GitHubRepositoryMetadata;
  cachedAt: number;
  expiresAt: number;
}

// Collection of cached repositories.
export type GitHubCache = Record<string, GitHubCacheEntry>;

// Combines curated project information with GitHub metadata.
export interface EnrichedProject extends Project {
  github: GitHubFetchResult;
}

// Represents the overall state of the Projects data hook.
export interface GitHubProjectsState {
  projects: EnrichedProject[];
  isLoading: boolean;
  isRefreshing: boolean;
  errors: Record<string, GitHubError>;
}
