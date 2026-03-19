import type { ChannelDefinition, SourceDescriptor } from "./types";

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:6688";

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

export const SOURCE_LIBRARY: SourceDescriptor[] = [
  {
    id: "qq-news",
    title: "腾讯新闻",
    shortTitle: "腾讯新闻",
    description: "综合热点与突发新闻",
    channel: "news",
    tone: "news",
  },
  {
    id: "weibo",
    title: "微博热搜",
    shortTitle: "微博",
    description: "实时舆论与社交话题",
    channel: "social",
    tone: "social",
  },
  {
    id: "ithome",
    title: "IT之家",
    shortTitle: "IT之家",
    description: "科技新闻与数码热度",
    channel: "tech",
    tone: "tech",
  },
  {
    id: "juejin",
    title: "稀土掘金",
    shortTitle: "掘金",
    description: "开发者文章与技术趋势",
    channel: "tech",
    tone: "tech",
  },
];

export const CHANNELS: ChannelDefinition[] = [
  {
    id: "news",
    label: "新闻频道",
    description: "追踪公共话题、要闻与快讯节奏。",
    tone: "news",
    sourceIds: ["qq-news"],
  },
  {
    id: "social",
    label: "微博 / 社交",
    description: "感知社交讨论热点与实时情绪波动。",
    tone: "social",
    sourceIds: ["weibo"],
  },
  {
    id: "tech",
    label: "IT / 技术",
    description: "聚焦科技资讯、开发者内容与行业观察。",
    tone: "tech",
    sourceIds: ["ithome", "juejin"],
  },
];

export const FEATURED_LIMIT = 6;

export const getApiUrl = (path: string) =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
