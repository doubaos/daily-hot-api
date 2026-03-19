const skeletonCards = Array.from({ length: 4 }, (_, index) => index);
const skeletonColumns = Array.from({ length: 3 }, (_, index) => index);

const DashboardSkeleton = () => {
  return (
    <div className="app-frame">
      <section className="hero-grid hero-grid--loading">
        <div className="panel panel--highlight skeleton-block skeleton-block--hero" />
        <div className="stack-grid">
          {skeletonCards.map((item) => (
            <div key={item} className="panel skeleton-block skeleton-block--stack" />
          ))}
        </div>
      </section>

      <section className="panel source-directory source-directory--loading">
        <div className="section-heading section-heading--compact">
          <div className="skeleton-inline skeleton-inline--wide" />
          <div className="skeleton-inline skeleton-inline--medium" />
        </div>
        <div className="source-directory__grid">
          {skeletonCards.concat(skeletonCards).map((item) => (
            <div key={`pill-${item}`} className="skeleton-pill" />
          ))}
        </div>
      </section>

      <section className="channel-grid">
        {skeletonColumns.map((item) => (
          <div key={item} className="panel channel-section channel-section--loading">
            <div className="skeleton-inline skeleton-inline--medium" />
            <div className="skeleton-inline skeleton-inline--wide" />
            <div className="channel-section__list">
              {skeletonCards.map((card) => (
                <div
                  key={`${item}-${card}`}
                  className="panel skeleton-block skeleton-block--compact"
                />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default DashboardSkeleton;
