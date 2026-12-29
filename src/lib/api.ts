export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.sunamitkd.ir";

export function apiUrl(path: string) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) return path;
  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("tsunami_token");
}

export function setToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem("tsunami_token", token);
  else localStorage.removeItem("tsunami_token");
}

type ApiOptions = RequestInit & { auth?: boolean; json?: unknown; formData?: FormData };

const inFlightMutations = new Map<string, Promise<unknown>>();

function mutationKey(path: string, options: ApiOptions): string | null {
  const method = (options.method || "GET").toUpperCase();
  if (method === "GET" || method === "HEAD") return null;
  let bodyKey = "";
  if (options.json !== undefined) {
    try { bodyKey = JSON.stringify(options.json); } catch { bodyKey = ""; }
  } else if (options.formData) {
    bodyKey = JSON.stringify(
      Array.from(options.formData.entries()).map(([key, value]) => {
        if (typeof value === "string") return [key, value];
        if (typeof File !== "undefined" && value instanceof File) {
          return [key, { name: value.name, size: value.size, type: value.type, lastModified: value.lastModified }];
        }
        return [key, String(value)];
      })
    );
  } else if (typeof options.body === "string") {
    bodyKey = options.body;
  }
  return `${method}:${path}:${bodyKey}`;
}

async function performRequest<T>(path: string, options: ApiOptions): Promise<T> {
  const headers = new Headers(options.headers || {});
  let body = options.body;

  if (options.json !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(options.json);
  }
  if (options.formData) {
    body = options.formData;
    // don't set content-type for FormData
  }

  if (options.auth) {
    const token = getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(apiUrl(path), {
    ...options,
    headers,
    body,
    cache: "no-store",
  });

  const text = await res.text();
  let data: any = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const message = (data && (data.detail || data.message)) || "خطا در ارتباط با سرور";
    throw new Error(typeof message === "string" ? message : JSON.stringify(message));
  }
  return data as T;
}

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const key = mutationKey(path, options);
  if (key) {
    const existing = inFlightMutations.get(key);
    if (existing) return existing as Promise<T>;
  }
  const request = performRequest<T>(path, options);
  if (!key) return request;
  inFlightMutations.set(key, request);
  try {
    return await request;
  } finally {
    if (inFlightMutations.get(key) === request) inFlightMutations.delete(key);
  }
}

export async function downloadAuthFile(path: string, filename: string) {
  const res = await fetch(apiUrl(path), {
    headers: { Authorization: `Bearer ${getToken() || ""}` },
  });
  if (!res.ok) throw new Error("خطا در دانلود فایل.");
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
