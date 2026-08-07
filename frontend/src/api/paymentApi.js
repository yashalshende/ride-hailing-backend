import { apiClient } from "./apiClient";

export function getMyPayments(token) {
  return apiClient("/payments/my", { token });
}

export function getPaymentByRideId(token, rideId) {
  return apiClient(`/payments/ride/${rideId}`, { token });
}

export function getAllPayments(token) {
  return apiClient("/payments", { token });
}
