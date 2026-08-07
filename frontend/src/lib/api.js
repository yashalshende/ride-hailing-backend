const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/+$/, "");

const NUMERIC_FIELDS = new Set([
  "currentLatitude",
  "currentLongitude",
  "serviceRadiusKm",
  "pickupLatitude",
  "pickupLongitude",
  "dropLatitude",
  "dropLongitude",
  "estimatedDistanceKm",
  "estimatedDurationMinutes",
  "actualDistanceKm",
  "actualDurationMinutes",
  "latitude",
  "longitude",
]);

export async function apiRequest(path, token, options = {}) {
  const { headers = {}, body, ...rest } = options;
  const requestHeaders = {
    Accept: "application/json",
    ...headers,
  };

  let requestBody = body;

  if (body !== undefined && !(body instanceof FormData)) {
    requestHeaders["Content-Type"] = "application/json";
    requestBody = JSON.stringify(body);
  }

  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(buildApiUrl(path), {
      ...rest,
      headers: requestHeaders,
      body: requestBody,
    });
  } catch {
    throw new Error("Unable to reach the server. Check your API base URL and network connection.");
  }

  const text = await response.text();
  const data = text ? safeJson(text) : null;

  if (!response.ok) {
    throw new Error(extractErrorMessage(data, response.status));
  }

  return data;
}

export function normalizePayload(values) {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, normalizeValue(key, value)]),
  );
}

function normalizeValue(key, value) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  if (trimmed === "") {
    return "";
  }

  if (NUMERIC_FIELDS.has(key)) {
    return Number(trimmed);
  }

  return trimmed;
}

function buildApiUrl(path) {
  if (!API_BASE) {
    return path;
  }

  return `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractErrorMessage(data, status) {
  if (!data) {
    return `Request failed (${status})`;
  }

  if (typeof data === "string") {
    return data;
  }

  return data.message || data.error || data.details || `Request failed (${status})`;
}
