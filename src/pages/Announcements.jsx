import { useState } from 'react';
import { announcements } from '../data/dummyData';
import AnnouncementCard from '../components/AnnouncementCard';
import './Announcements.css';

const Announcements = () => {
  const [filterType, setFilterType] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  const filteredAnnouncements = announcements.filter((announcement) => {
    const typeMatch = filterType === 'All' || announcement.type === filterType;
    const priorityMatch =
      filterPriority === 'All' || announcement.priority === filterPriority;
    return typeMatch && priorityMatch;
  });

  const types = ['All', 'Exam', 'Resources', 'Event', 'System', 'General'];
  const priorities = ['All', 'high', 'medium', 'low'];

  return (
    <div className="announcements-page">
      <div className="announcements-header">
        <h1>Announcements</h1>
        <p>Stay updated with the latest news and information</p>
      </div>

      <div className="announcements-container">
        <div className="announcements-filters">
          <div className="filter-card">
            <h3>Filter by Type</h3>
            <div className="filter-buttons">
              {types.map((type) => (
                <button
                  key={type}
                  className={`filter-btn ${filterType === type ? 'active' : ''}`}
                  onClick={() => setFilterType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-card">
            <h3>Filter by Priority</h3>
            <div className="filter-buttons">
              {priorities.map((priority) => (
                <button
                  key={priority}
                  className={`filter-btn ${filterPriority === priority ? 'active' : ''}`}
                  onClick={() => setFilterPriority(priority)}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          <div className="stats-card-announcement">
            <h3>📊 Quick Stats</h3>
            <div className="stats-list">
              <div className="stat-row">
                <span>Total Announcements:</span>
                <strong>{announcements.length}</strong>
              </div>
              <div className="stat-row">
                <span>High Priority:</span>
                <strong>
                  {announcements.filter((a) => a.priority === 'high').length}
                </strong>
              </div>
              <div className="stat-row">
                <span>This Week:</span>
                <strong>3</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="announcements-content">
          <div className="announcements-info">
            <p>
              Showing <strong>{filteredAnnouncements.length}</strong> announcements
            </p>
          </div>

          {filteredAnnouncements.length > 0 ? (
            <div className="announcements-list">
              {filteredAnnouncements.map((announcement) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} />
              ))}
            </div>
          ) : (
            <div className="no-announcements">
              <div className="no-results-icon">📢</div>
              <h3>No Announcements Found</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
