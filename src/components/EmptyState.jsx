import { navigate } from "../utils.js";

export default function EmptyState({
  title,
  copy,
  primaryAction,
  primaryLabel,
  secondaryAction,
  secondaryLabel
}) {
  const actionMap = {
    home: () => navigate("#home"),
    catalog: () => navigate("#catalog"),
    sale: () => navigate("#sale"),
    favorites: () => navigate("#favorites"),
    cart: () => navigate("#cart")
  };
  return (
    <div className="empty-state">
      <div className="empty-icon">✨</div>
      <h3>{title}</h3>
      <p>{copy}</p>
      <div className="empty-actions">
        <button className="primary-btn" type="button" onClick={actionMap[primaryAction]}>
          {primaryLabel}
        </button>
        <button className="ghost-btn" type="button" onClick={actionMap[secondaryAction]}>
          {secondaryLabel}
        </button>
      </div>
    </div>
  );
}
