// lib/api/csrf.ts
export async function fetchCSRFToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/csrf");
    const data = await res.json();
    return data.csrfToken;
  } catch (error) {
    console.error("Failed to fetch CSRF token:", error);
    return null;
  }
}
