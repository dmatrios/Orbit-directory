export class ApiError extends Error {
  status: number;
  url: string;

  constructor(message: string, status: number, url: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.url = url;
  }
}

type FetchJsonOptions = RequestInit & {
  signal?: AbortSignal;
};

export async function fetchJson<T>(url: string, options?: FetchJsonOptions): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options?.headers ?? {}),
    },
  });

  if (!res.ok) {
    // La API suele devolver { error: "There is nothing here" }
    let msg = `Request failed (${res.status})`;
    try {
      const data = (await res.json()) as { error?: string };
      if (data?.error) msg = data.error;
    } catch {
      // ignore json parse
    }
    throw new ApiError(msg, res.status, url);
  }

  return (await res.json()) as T;
}
