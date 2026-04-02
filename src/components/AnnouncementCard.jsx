import './AnnouncementCard.css';

const AnnouncementCard = ({ announcement }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#e74c3c';
      case 'medium':
        return '#f39c12';
      case 'low':
        return '#3498db';
      default:
        return '#95a5a6';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Exam':
        return '📝';
      case 'Resources':
        return '📚';
      case 'Event':
        return '🎉';
      case 'System':
        return '⚙️';
      default:
        return '📢';
    }
  };

  return (
    <div className="announcement-card">
      <div className="announcement-header">
        <div className="announcement-type">
          <span className="type-icon">{getTypeIcon(announcement.type)}</span>
          <span className="type-text">{announcement.type}</span>
        </div>
        <span
          className="priority-badge"
          style={{ background: getPriorityColor(announcement.priority) }}
        >
          {announcement.priority}
        </span>
      </div>

      <h3 className="announcement-title">{announcement.title}</h3>
      <p className="announcement-content">{announcement.content}</p>

      <div className="announcement-footer">
        <span className="announcement-date">📅 {announcement.date}</span>
        <span className="announcement-author">👤 {announcement.postedBy}</span>
      </div>
    </div>
  );
};

export default AnnouncementCard;
