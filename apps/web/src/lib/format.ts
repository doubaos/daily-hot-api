export const formatCount = (value?: number) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "热度待补充";
  }

  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(1)} 亿热度`;
  }

  if (value >= 10000) {
    return `${(value / 10000).toFixed(1)} 万热度`;
  }

  return `${value} 热度`;
};

export const formatTimestamp = (value?: number) => {
  if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
    return "时间待补充";
  }

  const input = new Date(value);
  if (Number.isNaN(input.getTime())) {
    return "时间待补充";
  }

  const delta = Date.now() - input.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (delta < hour) {
    return `${Math.max(1, Math.round(delta / minute))} 分钟前`;
  }

  if (delta < day) {
    return `${Math.max(1, Math.round(delta / hour))} 小时前`;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(input);
};

export const formatUpdateTime = (value: string | number | undefined) => {
  if (typeof value === "number") {
    return formatTimestamp(value);
  }

  if (typeof value === "string" && value.trim()) {
    return value;
  }

  return "更新中";
};

export const pickPrimaryLink = (mobileUrl?: string, url?: string) => {
  if (mobileUrl && mobileUrl.trim()) {
    return mobileUrl;
  }

  return url ?? "#";
};

export const getInitials = (value: string) => {
  const compact = value.replace(/\s+/g, "").slice(0, 2);
  return compact || "DH";
};
