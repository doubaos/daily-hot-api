import { FEATURED_LIMIT, getApiUrl } from "./constants";
import type { FeedResponse, RouteDirectoryResponse } from "./types";

const isMessageRecord = (value: unknown): value is { message?: string } => {
  return typeof value === "object" && value !== null && "message" in value;
};

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(getApiUrl(path), {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`接口 ${path} 返回了无法解析的内容`);
  }

  if (!response.ok) {
    if (isMessageRecord(payload) && payload.message) {
      throw new Error(payload.message);
    }
    throw new Error(`接口 ${path} 请求失败（${response.status}）`);
  }

  return payload as T;
}

export const fetchDirectory = () => requestJson<RouteDirectoryResponse>("/all");

export const fetchFeed = (sourceId: string, limit: number = FEATURED_LIMIT) => {
  const query = new URLSearchParams({ limit: String(limit) });
  return requestJson<FeedResponse>(`/${sourceId}?${query.toString()}`);
};
