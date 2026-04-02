import './StatsCard.css';

const StatsCard = ({ icon, title, value, color, trend }) => {
  return (
    <div className="stats-card" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="stats-icon" style={{ background: `${color}20` }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
      </div>
      <div className="stats-info">
        <h4 className="stats-title">{title}</h4>
        <p className="stats-value">{value}</p>
        {trend && (
          <span className={`stats-trend ${trend.type}`}>
            {trend.type === 'up' ? '📈' : '📉'} {trend.value}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
