const BASE_URL = import.meta.env.VITE_CHAT_CIPITI_API ?? "https://api.chatcipiti.invalid";
export async function http(path, options = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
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
            return undefined;
        }
        return (await response.json());
    }
    finally {
        clearTimeout(timeout);
    }
}
