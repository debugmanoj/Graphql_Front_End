export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="empty-state">
      {Icon && <Icon size={48} className="empty-icon" />}
      <h3 className="empty-title">{title}</h3>
      {description && <p className="mb-6">{description}</p>}
      {action}
    </div>
  );
};
