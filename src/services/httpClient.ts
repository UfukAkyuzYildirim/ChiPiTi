const BASE_URL = import.meta.env.VITE_CHAT_CIPITI_API ?? "https://api.chatcipiti.invalid";

interface RequestOptions extends RequestInit {
  skipAuth?: boolean;
}

export async function http<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (!options.skipAuth) {
    const token = import.meta.env.VITE_CHAT_CIPITI_KEY ?? "demo-token";
    headers.set("Authorization", `Bearer ${token}`);
  }

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers,
      signal: controller.signal
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || response.statusText);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}
