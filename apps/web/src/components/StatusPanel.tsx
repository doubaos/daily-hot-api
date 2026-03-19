interface StatusPanelProps {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const StatusPanel = ({ title, message, actionLabel, onAction }: StatusPanelProps) => {
  return (
    <section className="status-panel">
      <div className="status-panel__eyebrow">DailyHot Flow</div>
      <h1>{title}</h1>
      <p>{message}</p>
      {actionLabel && onAction ? (
        <button className="ghost-button" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
};

export default StatusPanel;
