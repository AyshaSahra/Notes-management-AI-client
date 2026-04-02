import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resources } from '../data/dummyData';
import ResourceCard from '../components/ResourceCard';
import './ResourceDetails.css';

const ResourceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const resource = resources.find((r) => r.id === parseInt(id));
  const [isSaved, setIsSaved] = useState(false);

  if (!resource) {
    return (
      <div className="resource-not-found">
        <h2>Resource Not Found</h2>
        <button onClick={() => navigate('/resources')}>Back to Resources</button>
      </div>
    );
  }

  const relatedResources = resources
    .filter(
      (r) =>
        r.id !== resource.id &&
        (r.subject === resource.subject || r.semester === resource.semester)
    )
    .slice(0, 3);

  const handleDownload = () => {
    alert(`Downloading: ${resource.title}`);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="resource-details-page">
      <div className="details-container">
        <button className="back-button" onClick={() => navigate('/resources')}>
          ← Back to Resources
        </button>

        <div className="details-main">
          <div className="details-image">
            <img src={resource.thumbnail} alt={resource.title} />
            <div className="details-type-badge">{resource.type}</div>
          </div>

          <div className="details-content">
            <h1 className="details-title">{resource.title}</h1>

            <div className="details-meta-row">
              <span className="meta-badge">📖 {resource.subject}</span>
              <span className="meta-badge">🎓 Semester {resource.semester}</span>
              <span className="meta-badge">📦 {resource.fileSize}</span>
            </div>

            <div className="details-stats-row">
              <div className="stat-box">
                <span className="stat-icon">⬇️</span>
                <div>
                  <div className="stat-value">{resource.downloads}</div>
                  <div className="stat-label">Downloads</div>
                </div>
              </div>
              <div className="stat-box">
                <span className="stat-icon">💾</span>
                <div>
                  <div className="stat-value">{resource.saves}</div>
                  <div className="stat-label">Saves</div>
                </div>
              </div>
            </div>

            <div className="details-description">
              <h3>Description</h3>
              <p>{resource.description}</p>
            </div>

            <div className="details-tags">
              <h4>Tags:</h4>
              <div className="tags-list">
                {resource.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="details-uploader">
              <h4>Uploaded By:</h4>
              <div className="uploader-card">
                <span className="uploader-icon">👤</span>
                <div>
                  <div className="uploader-name">{resource.uploadedBy}</div>
                  <div className="upload-date">
                    Uploaded on {resource.uploadDate}
                  </div>
                </div>
              </div>
            </div>

            <div className="details-actions">
              <button className="btn-download-large" onClick={handleDownload}>
                ⬇️ Download Resource
              </button>
              <button
                className={`btn-save-large ${isSaved ? 'saved' : ''}`}
                onClick={handleSave}
              >
                {isSaved ? '❤️ Saved' : '🤍 Save for Later'}
              </button>
              <button className="btn-preview-large">👁️ Preview</button>
            </div>
          </div>
        </div>

        {relatedResources.length > 0 && (
          <div className="related-section">
            <h2>Related Resources</h2>
            <div className="related-grid">
              {relatedResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceDetails;
