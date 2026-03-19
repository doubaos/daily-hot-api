import { useEffect, useMemo, useState } from "react";
import ChannelSection from "./components/ChannelSection";
import DashboardSkeleton from "./components/DashboardSkeleton";
import FeedCard from "./components/FeedCard";
import SourceDirectory from "./components/SourceDirectory";
import StatusPanel from "./components/StatusPanel";
import { fetchDirectory, fetchFeed } from "./lib/api";
import { API_BASE_URL, CHANNELS, SOURCE_LIBRARY } from "./lib/constants";
import {
  buildChannelCollections,
  buildMixedFeed,
  buildSourceStates,
  getErrorMessage,
  getHealthySources,
  getLastUpdate,
} from "./lib/dashboard";
import { formatUpdateTime } from "./lib/format";
import type {
  CSSVariableStyle,
  FeedResponse,
  RouteDirectoryResponse,
  SourceState,
} from "./lib/types";

interface DashboardState {
  status: "loading" | "ready" | "error";
  directory?: RouteDirectoryResponse;
  sources: SourceState[];
  error?: string;
}

const initialState: DashboardState = {
  status: "loading",
  sources: [],
};

const App = () => {
  const [state, setState] = useState<DashboardState>(initialState);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      setState((current) => ({ ...current, status: "loading", error: undefined }));

      try {
        const directory = await fetchDirectory();
        const feedResults = await Promise.all(
          SOURCE_LIBRARY.map(async (source) => {
            try {
              const feed = await fetchFeed(source.id);
              return { id: source.id, feed };
            } catch (error) {
              return { id: source.id, error: getErrorMessage(error) };
            }
          }),
        );

        if (!active) {
          return;
        }

        const feeds = feedResults.reduce<Partial<Record<string, FeedResponse>>>(
          (accumulator, result) => {
            if ("feed" in result) {
              accumulator[result.id] = result.feed;
            }
            return accumulator;
          },
          {},
        );

        const failures = feedResults.reduce<Partial<Record<string, string>>>(
          (accumulator, result) => {
            if ("error" in result && result.error) {
              accumulator[result.id] = result.error;
            }
            return accumulator;
          },
          {},
        );

        const sources = buildSourceStates(directory, feeds, failures);
        const hasReadyFeed = sources.some((source) => source.feed?.data.length);

        setState({
          status: hasReadyFeed ? "ready" : "error",
          directory,
          sources,
          error: hasReadyFeed ? undefined : "来源接口暂时不可用，请确认后端已启动且开放跨域访问。",
        });
      } catch (error) {
        if (!active) {
          return;
        }

        setState({
          status: "error",
          sources: [],
          error: getErrorMessage(error),
        });
      }
    };

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  const mixedFeed = useMemo(() => buildMixedFeed(state.sources), [state.sources]);
  const channelCollections = useMemo(() => buildChannelCollections(state.sources), [state.sources]);
  const healthySources = useMemo(() => getHealthySources(state.sources), [state.sources]);
  const lastUpdate = useMemo(() => getLastUpdate(state.sources), [state.sources]);

  if (state.status === "loading") {
    return (
      <div className="page-shell">
        <header className="topbar">
          <div>
            <span className="topbar__eyebrow">DailyHot Flow</span>
            <h1>现代信息流首页</h1>
          </div>
        </header>
        <DashboardSkeleton />
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="page-shell page-shell--centered">
        <StatusPanel
          title="信息流暂时离线"
          message={state.error ?? "无法连接到来源目录，请检查前端环境变量和后端服务。"}
          actionLabel="刷新重试"
          onAction={() => window.location.reload()}
        />
      </div>
    );
  }

  if (!mixedFeed.length || !state.directory) {
    return (
      <div className="page-shell page-shell--centered">
        <StatusPanel
          title="当前没有可展示内容"
          message="目录已读取成功，但示例来源还没有返回数据。请稍后再试，或检查目标接口是否可用。"
          actionLabel="重新加载"
          onAction={() => window.location.reload()}
        />
      </div>
    );
  }

  const leadEntry = mixedFeed[0];
  const railEntries = mixedFeed.slice(1, 5);
  const streamEntries = mixedFeed.slice(5);

  return (
    <div className="page-shell">
      <header className="topbar" style={{ "--delay": "0.04s" } as CSSVariableStyle}>
        <div>
          <span className="topbar__eyebrow">DailyHot Flow</span>
          <p>
            使用 `/all`
            作为来源目录，聚合新闻、社交与技术热榜；不同频道用不同色调区分，既适合桌面长浏览，也适合移动端快速扫读。
          </p>
        </div>
        <div className="topbar__actions">
          <a className="ghost-button" href={`${API_BASE_URL}/`} target="_blank" rel="noreferrer">
            查看原后端首页
          </a>
          <button
            className="ghost-button ghost-button--strong"
            type="button"
            onClick={() => window.location.reload()}
          >
            刷新内容
          </button>
        </div>
      </header>

      <main className="app-frame">
        <section className="hero-grid" style={{ "--delay": "0.08s" } as CSSVariableStyle}>
          <div className="panel panel--highlight">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="section-heading__eyebrow">混合精选流</span>
                <h2>来自四个真实接口的首页编排</h2>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <strong>{healthySources}</strong>
                  <span>可用来源</span>
                </div>
                <div className="hero-stat">
                  <strong>{state.directory.count}</strong>
                  <span>目录总数</span>
                </div>
                <div className="hero-stat">
                  <strong>{formatUpdateTime(lastUpdate)}</strong>
                  <span>最近刷新</span>
                </div>
              </div>
            </div>

            <div className="hero-lead">
              <FeedCard item={leadEntry} variant="hero" rank={0} />
            </div>

            {streamEntries.length ? (
              <div className="stream-strip">
                {streamEntries.map((item, index) => (
                  <FeedCard key={`${item.sourceId}-${item.id}`} item={item} rank={index + 5} />
                ))}
              </div>
            ) : null}
          </div>

          <aside className="stack-grid">
            <div className="panel panel--sidebar">
              <div className="section-heading section-heading--compact">
                <div>
                  <span className="section-heading__eyebrow">首屏速览</span>
                  <h2>以卡片节奏快速扫读</h2>
                </div>
              </div>
              <div className="stack-grid__cards">
                {railEntries.map((item, index) => (
                  <FeedCard key={`${item.sourceId}-${item.id}`} item={item} rank={index + 1} />
                ))}
              </div>
            </div>

            <div className="panel panel--sidebar panel--brief">
              <div className="section-heading section-heading--compact">
                <div>
                  <span className="section-heading__eyebrow">浏览逻辑</span>
                  <h2>频道分层，不强依赖完整字段</h2>
                </div>
              </div>
              <div className="brief-list">
                <div className="brief-item">
                  <strong>新闻</strong>
                  <span>腾讯新闻补足封面、摘要和来源信息。</span>
                </div>
                <div className="brief-item">
                  <strong>社交</strong>
                  <span>微博热搜重点展示话题词与上榜时间。</span>
                </div>
                <div className="brief-item">
                  <strong>技术</strong>
                  <span>IT之家与掘金组合成开发者浏览入口。</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <SourceDirectory
          totalRoutes={state.directory.count}
          channels={CHANNELS}
          sources={state.sources}
        />

        <section className="channel-grid">
          {channelCollections.map(({ channel, items, sources }, index) => (
            <ChannelSection
              key={channel.id}
              title={channel.label}
              description={channel.description}
              tone={channel.tone}
              items={items}
              sources={sources}
              styleDelay={`${0.2 + index * 0.05}s`}
            />
          ))}
        </section>
      </main>
    </div>
  );
};

export default App;
