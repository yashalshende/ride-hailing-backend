export function required(message) {
  return (value) => {
    if (value === null || value === undefined) {
      return message;
    }

    if (typeof value === "string" && value.trim() === "") {
      return message;
    }

    return "";
  };
}

export function email(message = "Enter a valid email address.") {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return (value) => {
    if (typeof value !== "string" || value.trim() === "") {
      return "";
    }

    return emailPattern.test(value.trim()) ? "" : message;
  };
}

export function minLength(length, message) {
  return (value) => {
    if (typeof value !== "string" || value.trim() === "") {
      return "";
    }

    return value.trim().length >= length
      ? ""
      : message || `Enter at least ${length} characters.`;
  };
}

export function phone(message = "Phone must contain 10 to 15 digits.") {
  return pattern(/^[0-9]{10,15}$/, message);
}

export function pattern(regex, message) {
  return (value) => {
    if (typeof value !== "string" || value.trim() === "") {
      return "";
    }

    return regex.test(value.trim()) ? "" : message;
  };
}

export function numberRange({ min, max, integer = false, message }) {
  return (value) => {
    if (value === "" || value === null || value === undefined) {
      return "";
    }

    const parsed = Number(value);

    if (!Number.isFinite(parsed)) {
      return message || "Enter a valid number.";
    }

    if (integer && !Number.isInteger(parsed)) {
      return message || "Enter a whole number.";
    }

    if (min !== undefined && parsed < min) {
      return message || `Enter a value greater than or equal to ${min}.`;
    }

    if (max !== undefined && parsed > max) {
      return message || `Enter a value less than or equal to ${max}.`;
    }

    return "";
  };
}

export function composeValidators(...validators) {
  return (value, values) => {
    for (const validator of validators) {
      const result = validator?.(value, values);
      if (result) {
        return result;
      }
    }

    return "";
  };
}
