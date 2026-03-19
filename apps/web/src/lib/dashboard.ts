import { CHANNELS, SOURCE_LIBRARY } from "./constants";
import type {
  ChannelDefinition,
  FeedResponse,
  MixedFeedEntry,
  RouteDirectoryResponse,
  SourceState,
} from "./types";

export const getErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "请求失败，请稍后重试。";
};

export const buildSourceStates = (
  directory: RouteDirectoryResponse,
  feeds: Partial<Record<string, FeedResponse>>,
  failures: Partial<Record<string, string>>,
): SourceState[] => {
  return SOURCE_LIBRARY.map((descriptor) => ({
    descriptor,
    directory: directory.routes.find((route) => route.name === descriptor.id),
    feed: feeds[descriptor.id],
    error: failures[descriptor.id],
  }));
};

const compareEntries = (left: MixedFeedEntry, right: MixedFeedEntry) => {
  const leftTimestamp = typeof left.timestamp === "number" ? left.timestamp : -1;
  const rightTimestamp = typeof right.timestamp === "number" ? right.timestamp : -1;

  if (leftTimestamp !== rightTimestamp) {
    return rightTimestamp - leftTimestamp;
  }

  const leftHot = typeof left.hot === "number" ? left.hot : -1;
  const rightHot = typeof right.hot === "number" ? right.hot : -1;

  if (leftHot !== rightHot) {
    return rightHot - leftHot;
  }

  return left.order - right.order;
};

export const buildMixedFeed = (sources: SourceState[]): MixedFeedEntry[] => {
  const entries = sources.flatMap((source) => {
    const items = source.feed?.data ?? [];
    return items.map((item, index) => ({
      ...item,
      sourceId: source.descriptor.id,
      sourceTitle: source.descriptor.shortTitle,
      feedTitle: source.feed?.title ?? source.descriptor.title,
      tone: source.descriptor.tone,
      channel: source.descriptor.channel,
      fromCache: source.feed?.fromCache ?? false,
      updateTime: source.feed?.updateTime ?? "",
      order: index,
    }));
  });

  return entries.sort(compareEntries).slice(0, 12);
};

export const buildChannelCollections = (sources: SourceState[]) => {
  return CHANNELS.map((channel) => {
    const scopedSources = sources.filter((source) =>
      channel.sourceIds.includes(source.descriptor.id),
    );
    const items = scopedSources
      .flatMap((source) => {
        const feedItems = source.feed?.data ?? [];
        return feedItems.map((item, index) => ({
          ...item,
          sourceId: source.descriptor.id,
          sourceTitle: source.descriptor.shortTitle,
          feedTitle: source.feed?.title ?? source.descriptor.title,
          tone: source.descriptor.tone,
          channel: source.descriptor.channel,
          fromCache: source.feed?.fromCache ?? false,
          updateTime: source.feed?.updateTime ?? "",
          order: index,
        }));
      })
      .sort(compareEntries)
      .slice(0, 6);

    return {
      channel,
      items,
      sources: scopedSources,
    };
  });
};

export const getHealthySources = (sources: SourceState[]) =>
  sources.filter((source) => source.feed && !source.error).length;

export const getLastUpdate = (sources: SourceState[]) => {
  const values = sources
    .map((source) => source.feed?.updateTime)
    .filter((value): value is string | number => value !== undefined);

  return values[0];
};

export const getChannelMeta = (channel: ChannelDefinition, sources: SourceState[]) => {
  return sources.filter((source) => channel.sourceIds.includes(source.descriptor.id));
};
