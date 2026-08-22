// Minimal auth session helper.
// The backend doesn't issue tokens yet (see routes/auth.py), so for this
// hackathon build we persist the user object returned by /login or /register
// in localStorage and treat its presence as "logged in".

export interface GlobeTrotterUser {
  id: number;
  full_name: string;
  email: string;
}

const STORAGE_KEY = "globetrotter_user";

export function getUser(): GlobeTrotterUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GlobeTrotterUser) : null;
  } catch {
    return null;
  }
}

export function setUser(user: GlobeTrotterUser): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearUser(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function isLoggedIn(): boolean {
  return getUser() !== null;
}
