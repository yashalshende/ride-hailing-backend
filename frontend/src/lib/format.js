const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatMoney(value, fallback = "Pending") {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return fallback;
  }

  return currencyFormatter.format(value);
}

export function formatDate(value) {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function statusTone(value = "") {
  const normalized = String(value).toUpperCase();

  if (["SUCCESS", "COMPLETED", "AVAILABLE", "MATCHED"].includes(normalized)) {
    return "success";
  }

  if (["ONGOING", "ACCEPTED", "REQUESTED"].includes(normalized)) {
    return "info";
  }

  if (["CANCELLED", "FAILED"].includes(normalized)) {
    return "danger";
  }

  if (["BUSY", "PENDING", "NOT_READY", "IDLE"].includes(normalized)) {
    return "warning";
  }

  return "neutral";
}

export function titleize(value = "") {
  if (!value || value === "null" || value === "undefined") {
    return "Unknown";
  }

  if (value === "ROLE_RIDER") {
    return "Rider";
  }

  if (value === "ROLE_DRIVER") {
    return "Driver";
  }

  if (value === "ROLE_ADMIN") {
    return "Admin";
  }

  return value
    .toLowerCase()
    .replace(/^role_/, "")
    .replaceAll("_", " ")
    .replace(/^role /, "")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
