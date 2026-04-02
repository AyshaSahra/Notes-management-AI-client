import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ResourceCard.css';

const ResourceCard = ({ resource }) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    alert(`Downloading: ${resource.title}`);
  };

  const handleCardClick = () => {
    navigate(`/resources/${resource.id}`);
  };

  return (
    <div className="resource-card" onClick={handleCardClick}>
      <div className="resource-thumbnail">
        <img src={resource.thumbnail} alt={resource.title} />
        <div className="resource-type-badge">{resource.type}</div>
      </div>

      <div className="resource-content">
        <h3 className="resource-title">{resource.title}</h3>
        <p className="resource-description">{resource.description}</p>

        <div className="resource-meta">
          <span className="meta-item">📖 {resource.subject}</span>
          <span className="meta-item">🎓 Sem {resource.semester}</span>
        </div>

        <div className="resource-tags">
          {resource.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>

        <div className="resource-stats">
          <span className="stat-item">⬇️ {resource.downloads}</span>
          <span className="stat-item">💾 {resource.saves}</span>
          <span className="stat-item">📦 {resource.fileSize}</span>
        </div>

        <div className="resource-footer">
          <div className="uploader-info">
            <span className="uploader-name">👤 {resource.uploadedBy}</span>
            <span className="upload-date">{resource.uploadDate}</span>
          </div>
        </div>

        <div className="resource-actions">
          <button className="btn-preview" onClick={(e) => e.stopPropagation()}>
            👁️ Preview
          </button>
          <button className="btn-download" onClick={handleDownload}>
            ⬇️ Download
          </button>
          <button
            className={`btn-save ${isSaved ? 'saved' : ''}`}
            onClick={handleSave}
          >
            {isSaved ? '❤️' : '🤍'} {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
