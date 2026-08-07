import { apiClient } from "./apiClient";

export function login(payload) {
  return apiClient("/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function registerRider(payload) {
  return apiClient("/auth/register/rider", {
    method: "POST",
    body: payload,
  });
}

export function registerDriver(payload) {
  return apiClient("/auth/register/driver", {
    method: "POST",
    body: payload,
  });
}

export function getCurrentUser(token) {
  return apiClient("/auth/me", { token });
}
