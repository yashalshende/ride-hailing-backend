export const SESSION_KEY = "ride-hailing-session";

export function getSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    window.localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function saveSession(session) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function roleHome(role) {
  if (role === "ROLE_DRIVER") {
    return "/driver";
  }
  if (role === "ROLE_ADMIN") {
    return "/admin";
  }
  return "/rider";
}

export function roleLabel(role) {
  if (role === "ROLE_DRIVER") {
    return "Driver";
  }
  if (role === "ROLE_ADMIN") {
    return "Admin";
  }
  return "Rider";
}

export function roleEntryPath(role) {
  if (role === "ROLE_DRIVER") {
    return "/register/driver";
  }
  if (role === "ROLE_ADMIN") {
    return "/login?switchRole=ROLE_ADMIN";
  }
  return "/register/rider";
}

export function roleSwitchPath(role) {
  return `/login?switchRole=${encodeURIComponent(role)}`;
}

export function navTarget(path, requiredRole, session) {
  if (!requiredRole) {
    return path;
  }

  if (!session) {
    return roleEntryPath(requiredRole);
  }

  if (session.role === requiredRole) {
    return path;
  }

  return roleSwitchPath(requiredRole);
}
