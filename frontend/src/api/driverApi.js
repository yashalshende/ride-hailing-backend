import { apiClient } from "./apiClient";

export function getMyDriverProfile(token) {
  return apiClient("/drivers/me", { token });
}

export function getMyDriverRides(token) {
  return apiClient("/drivers/me/rides", { token });
}

export function getNearbyRideRequests(token) {
  return apiClient("/drivers/me/nearby-requests", { token });
}

export function updateDriverLocation(token, payload) {
  return apiClient("/drivers/me/location", {
    token,
    method: "PATCH",
    body: payload,
  });
}

export function updateDriverAvailability(token, payload) {
  return apiClient("/drivers/me/availability", {
    token,
    method: "PATCH",
    body: payload,
  });
}

export function getAllDrivers(token) {
  return apiClient("/drivers", { token });
}
