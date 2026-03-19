import type { CSSVariableStyle, MixedFeedEntry, SourceState, ToneName } from "../lib/types";
import FeedCard from "./FeedCard";

interface ChannelSectionProps {
  title: string;
  description: string;
  tone: ToneName;
  items: MixedFeedEntry[];
  sources: SourceState[];
  styleDelay: string;
}

const ChannelSection = ({
  title,
  description,
  tone,
  items,
  sources,
  styleDelay,
}: ChannelSectionProps) => {
  const errors = sources.filter((source) => source.error);

  return (
    <section
      className="panel channel-section"
      data-tone={tone}
      style={{ "--delay": styleDelay } as CSSVariableStyle}
    >
      <div className="section-heading">
        <div>
          <span className="section-heading__eyebrow">{title}</span>
          <h2>{description}</h2>
        </div>
        <div className="section-heading__meta">
          {sources.map((source) => (
            <span className="section-chip" key={source.descriptor.id}>
              {source.descriptor.shortTitle}
            </span>
          ))}
        </div>
      </div>

      {errors.length ? (
        <div className="inline-state inline-state--warning">
          {errors.map((source) => `${source.descriptor.shortTitle}：${source.error}`).join("；")}
        </div>
      ) : null}

      {items.length ? (
        <div className="channel-section__list">
          {items.map((item, index) => (
            <FeedCard key={`${item.sourceId}-${item.id}`} item={item} rank={index} />
          ))}
        </div>
      ) : (
        <div className="inline-state">该频道暂时没有可展示的数据。</div>
      )}
    </section>
  );
};

export default ChannelSection;
