import {
  formatCount,
  formatTimestamp,
  formatUpdateTime,
  getInitials,
  pickPrimaryLink,
} from "../lib/format";
import type { MixedFeedEntry } from "../lib/types";

interface FeedCardProps {
  item: MixedFeedEntry;
  variant?: "hero" | "compact";
  rank?: number;
}

const FeedCard = ({ item, variant = "compact", rank }: FeedCardProps) => {
  const link = pickPrimaryLink(item.mobileUrl, item.url);
  const showCover = Boolean(item.cover);
  const meta = [item.author, formatTimestamp(item.timestamp), formatCount(item.hot)].filter(
    Boolean,
  );

  return (
    <article className={`feed-card feed-card--${variant}`} data-tone={item.tone}>
      <a className="feed-card__link" href={link} target="_blank" rel="noreferrer">
        <div className="feed-card__media" aria-hidden="true">
          {showCover ? (
            <img src={item.cover} alt="" loading="lazy" />
          ) : (
            <div className="feed-card__fallback">
              <span>{getInitials(item.sourceTitle)}</span>
            </div>
          )}
          <div className="feed-card__overlay" />
          <div className="feed-card__badges">
            {typeof rank === "number" ? <span className="feed-badge">0{rank + 1}</span> : null}
            <span className="feed-badge feed-badge--soft">{item.sourceTitle}</span>
          </div>
        </div>

        <div className="feed-card__body">
          <div className="feed-card__kicker">
            <span>{item.feedTitle}</span>
            <span>{item.fromCache ? "缓存" : "实时"}</span>
          </div>
          <h3>{item.title}</h3>
          {item.desc ? <p className="feed-card__desc">{item.desc}</p> : null}
          <div className="feed-card__footer">
            <div className="feed-card__meta">
              {meta.map((part) => (
                <span key={part}>{part}</span>
              ))}
            </div>
            <span className="feed-card__update">{formatUpdateTime(item.updateTime)}</span>
          </div>
        </div>
      </a>
    </article>
  );
};

export default FeedCard;
