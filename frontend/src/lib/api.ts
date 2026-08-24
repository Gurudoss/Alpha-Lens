const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

interface JsonResponse {
  error?: string;
  code?: string;
  [key: string]: unknown;
}

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function parseJson(response: Response): Promise<JsonResponse> {
  try {
    return (await response.json()) as JsonResponse;
  } catch {
    return {};
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers ?? {}),
    },
  });

  if (!response.ok) {
    const payload = await parseJson(response);
    throw new ApiError(payload.error ?? 'Request failed', response.status, payload.code);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export interface AuthUser {
  id: string;
  email: string;
}

interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export function signup(payload: {
  email: string;
  password: string;
  confirmPassword: string;
}) {
  return request<{ user: AuthUser }>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function login(payload: { email: string; password: string }) {
  return request<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function forgotPassword(payload: { email: string }) {
  return request<{ message: string }>('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function resetPassword(payload: {
  token: string;
  password: string;
  confirmPassword: string;
}) {
  return request<{ message: string }>('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function refresh() {
  return request<AuthResponse>('/auth/refresh', {
    method: 'POST',
  });
}

export function logout() {
  return request<void>('/auth/logout', {
    method: 'POST',
  });
}

export function getMe(accessToken: string) {
  return request<{ user: AuthUser }>('/auth/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export interface CompanyAnalysisRequest {
  symbol: string;
  companyName?: string;
  exchange?: string;
  country?: string;
  analysisType?: string;
  includeFinancials: boolean;
  includeNews: boolean;
  includeRisk: boolean;
  includeCompetitors: boolean;
  financialYears?: number;
  model?: string;
  provider?: string;
}

export interface CompanyAnalysisResponse {
  symbol: string;
  companyName: string;
  exchange: string;
  sector: string;
  industry: string;
  marketCap: string;
  summary: string;
  financialAnalysis: string;
  newsAnalysis: string;
  riskAnalysis: string;
  opportunityAnalysis: string;
  recommendation: string;
  confidenceScore: number;

  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  risks: string[];

  provider: string;
  model: string;

  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  responseTime?: number;
  generatedAt?: string;
}

export function analyzeCompany(
  payload: CompanyAnalysisRequest
) {
  return request<CompanyAnalysisResponse>(
    '/api/v1/ai/company/analysis',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
}

export function getApiBaseUrl(): string {
  return API_BASE_URL;
}
