import { apiClient } from "./apiClient";

export function getMyRiderProfile(token) {
  return apiClient("/riders/me", { token });
}

export function getMyRiderRides(token) {
  return apiClient("/riders/me/rides", { token });
}

export function getAllRiders(token) {
  return apiClient("/riders", { token });
}
