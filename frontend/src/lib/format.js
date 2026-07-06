const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export function formatMoney(value) {
  if (typeof value !== "number") {
    return "INR 0.00";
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

  if (["SUCCESS", "COMPLETED", "AVAILABLE", "ROLE_ADMIN"].includes(normalized)) {
    return "success";
  }

  if (["ONGOING", "ACCEPTED", "REQUESTED", "ROLE_DRIVER"].includes(normalized)) {
    return "info";
  }

  if (["CANCELLED", "FAILED"].includes(normalized)) {
    return "danger";
  }

  if (["BUSY", "PENDING", "ROLE_RIDER"].includes(normalized)) {
    return "warning";
  }

  return "neutral";
}

export function titleize(value = "") {
  return value
    .toLowerCase()
    .replace(/^role_/, "")
    .replaceAll("_", " ")
    .replace(/^role /, "")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
