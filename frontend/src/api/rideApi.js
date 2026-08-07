import { apiClient } from "./apiClient";

export function createRide(token, payload) {
  return apiClient("/rides", {
    token,
    method: "POST",
    body: payload,
  });
}

export function getRideById(token, rideId) {
  return apiClient(`/rides/${rideId}`, { token });
}

export function getAllRides(token) {
  return apiClient("/rides", { token });
}

export function acceptRide(token, rideId) {
  return apiClient(`/rides/${rideId}/accept`, {
    token,
    method: "PATCH",
  });
}

export function startRide(token, rideId) {
  return apiClient(`/rides/${rideId}/start`, {
    token,
    method: "PATCH",
  });
}

export function completeRide(token, rideId, payload) {
  return apiClient(`/rides/${rideId}/complete`, {
    token,
    method: "PATCH",
    body: payload,
  });
}

export function cancelRide(token, rideId) {
  return apiClient(`/rides/${rideId}/cancel`, {
    token,
    method: "PATCH",
  });
}
