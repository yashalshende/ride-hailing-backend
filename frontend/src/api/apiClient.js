import { apiRequest } from "../lib/api";

export function apiClient(path, { token = null, ...options } = {}) {
  return apiRequest(path, token, options);
}
