import type { CSSProperties } from "react";

export type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>;

export interface RouteDirectoryItem {
  name: string;
  path?: string;
  message?: string;
}

export interface RouteDirectoryResponse {
  code: number;
  count: number;
  routes: RouteDirectoryItem[];
}

export interface FeedItem {
  id: number | string;
  title: string;
  cover?: string;
  author?: string;
  desc?: string;
  hot?: number;
  timestamp?: number;
  url: string;
  mobileUrl: string;
}

export interface FeedResponse {
  code: number;
  updateTime: string | number;
  fromCache: boolean;
  data: FeedItem[];
  message?: string;
  name: string;
  title: string;
  type: string;
  description?: string;
  params?: Record<string, unknown>;
  total: number;
  link?: string;
}

export type ChannelKey = "news" | "social" | "tech";
export type ToneName = "mixed" | ChannelKey;

export interface SourceDescriptor {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  channel: ChannelKey;
  tone: ToneName;
}

export interface SourceState {
  descriptor: SourceDescriptor;
  directory?: RouteDirectoryItem;
  feed?: FeedResponse;
  error?: string;
}

export interface MixedFeedEntry extends FeedItem {
  sourceId: string;
  sourceTitle: string;
  feedTitle: string;
  tone: ToneName;
  channel: ChannelKey;
  fromCache: boolean;
  updateTime: string | number;
  order: number;
}

export interface ChannelDefinition {
  id: ChannelKey;
  label: string;
  description: string;
  tone: ToneName;
  sourceIds: string[];
}
