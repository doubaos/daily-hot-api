import { getApiUrl } from "../lib/constants";
import type { CSSVariableStyle, ChannelDefinition, SourceState } from "../lib/types";

interface SourceDirectoryProps {
  totalRoutes: number;
  channels: ChannelDefinition[];
  sources: SourceState[];
}

const SourceDirectory = ({ totalRoutes, channels, sources }: SourceDirectoryProps) => {
  return (
    <section className="panel source-directory" style={{ "--delay": "0.14s" } as CSSVariableStyle}>
      <div className="section-heading section-heading--compact">
        <div>
          <span className="section-heading__eyebrow">来源目录</span>
          <h2>从 `/all` 派生的频道入口</h2>
        </div>
        <a className="ghost-button" href={getApiUrl("/all")} target="_blank" rel="noreferrer">
          查看原始目录（{totalRoutes}）
        </a>
      </div>

      <div className="source-directory__groups">
        {channels.map((channel) => {
          const scopedSources = sources.filter((source) =>
            channel.sourceIds.includes(source.descriptor.id),
          );
          return (
            <div className="source-group" key={channel.id} data-tone={channel.tone}>
              <div className="source-group__header">
                <h3>{channel.label}</h3>
                <p>{channel.description}</p>
              </div>
              <div className="source-directory__grid">
                {scopedSources.map((source) => {
                  const isAvailable = Boolean(source.directory?.path);
                  return (
                    <a
                      key={source.descriptor.id}
                      className={`source-pill ${isAvailable ? "" : "source-pill--muted"}`}
                      href={isAvailable ? getApiUrl(source.directory?.path ?? "/all") : undefined}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{source.descriptor.shortTitle}</span>
                      <small>
                        {isAvailable ? "API 在线" : (source.directory?.message ?? "目录缺失")}
                      </small>
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SourceDirectory;
