export const SESSION_KEY = "ride-hailing-session";

export function getSession() {
  const raw = window.localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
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
