import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { dashboardAPI } from '../services/api';
import StatsCard from '../components/StatsCard';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const isAdmin = user?.role === 'admin';
        const response = isAdmin 
          ? await dashboardAPI.getAdmin() 
          : await dashboardAPI.getStudent();
        
        setDashboardData(response.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="loading">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  // Calculate stats based on real data
  const studentStats = dashboardData ? [
    {
      icon: '⬇️',
      title: 'Total Downloads',
      value: dashboardData.stats?.totalDownloads || 0,
      color: '#3498db',
    },
    {
      icon: '📤',
      title: 'My Uploads',
      value: dashboardData.stats?.myUploads || 0,
      color: '#2ecc71',
    },
    {
      icon: '💾',
      title: 'Saved Resources',
      value: dashboardData.stats?.savedResources || 0,
      color: '#e74c3c',
    },
    {
      icon: '⭐',
      title: 'Contribution Points',
      value: (dashboardData.stats?.myUploads || 0) * 10,
      color: '#f39c12',
    },
  ] : [];

  const adminStats = dashboardData ? [
    {
      icon: '👥',
      title: 'Total Users',
      value: dashboardData.stats?.totalUsers || 0,
      color: '#3498db',
    },
    {
      icon: '📚',
      title: 'Total Resources',
      value: dashboardData.stats?.totalResources || 0,
      color: '#2ecc71',
    },
    {
      icon: '📢',
      title: 'Announcements',
      value: dashboardData.stats?.totalAnnouncements || 0,
      color: '#9b59b6',
    },
    {
      icon: '👨‍🎓',
      title: 'Students',
      value: dashboardData.stats?.studentCount || 0,
      color: '#e67e22',
    },
  ] : [];

  const displayStats = isAdmin ? adminStats : studentStats;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Welcome back, {user.name}! 👋</h1>
            <p>
              {isAdmin
                ? 'Here\'s what\'s happening with your platform today'
                : 'Track your learning progress and contributions'}
            </p>
          </div>
          {!isAdmin && (
            <button className="btn-upload" onClick={() => navigate('/upload')}>
              📤 Upload Resource
            </button>
          )}
        </div>
      </div>

      <div className="dashboard-container">
        <div className="stats-grid">
          {displayStats.map((stat, index) => (
            <StatsCard
              key={index}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              color={stat.color}
              trend={stat.trend}
            />
          ))}
        </div>

        {error && <div className="error-message">{error}</div>}

        {isAdmin ? (
          <>
            <div className="dashboard-section">
              <h2>Recent Resources</h2>
              <div className="recent-list">
                {dashboardData?.recentResources?.length > 0 ? (
                  dashboardData.recentResources.slice(0, 5).map((resource) => (
                    <div key={resource._id} className="recent-item">
                      <span className="recent-badge">📚</span>
                      <div className="recent-info">
                        <p className="recent-title">{resource.title}</p>
                        <span className="recent-meta">
                          by {resource.uploadedBy?.name || 'Unknown'} • {resource.subject}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No recent resources</p>
                )}
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Recent Users</h2>
              <div className="recent-list">
                {dashboardData?.recentUsers?.length > 0 ? (
                  dashboardData.recentUsers.slice(0, 5).map((u) => (
                    <div key={u._id} className="recent-item">
                      <span className="recent-badge">👤</span>
                      <div className="recent-info">
                        <p className="recent-title">{u.name}</p>
                        <span className="recent-meta">
                          {u.email} • {u.role}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-data">No recent users</p>
                )}
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Quick Actions</h2>
              <div className="actions-grid">
                <button className="action-btn" onClick={() => navigate('/resources')}>
                  <span className="action-icon">📚</span>
                  <span>Manage Resources</span>
                </button>
                <button className="action-btn" onClick={() => navigate('/announcements')}>
                  <span className="action-icon">📢</span>
                  <span>Manage Announcements</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="dashboard-section">
              <h2>My Recent Uploads</h2>
              <div className="activity-list">
                {dashboardData?.myUploads?.length > 0 ? (
                  dashboardData.myUploads.slice(0, 5).map((resource) => (
                    <div key={resource._id} className="activity-item">
                      <span className="activity-badge upload">📤</span>
                      <div className="activity-info">
                        <p className="activity-title">{resource.title}</p>
                        <span className="activity-date">
                          {new Date(resource.createdAt).toLocaleDateString()} • {resource.subject}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <p>You haven't uploaded any resources yet.</p>
                    <button className="btn-upload-small" onClick={() => navigate('/upload')}>
                      Upload Your First Resource
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Saved Resources</h2>
              <div className="activity-list">
                {dashboardData?.savedResources?.length > 0 ? (
                  dashboardData.savedResources.slice(0, 5).map((resource) => (
                    <div key={resource._id} className="activity-item">
                      <span className="activity-badge save">💾</span>
                      <div className="activity-info">
                        <p className="activity-title">{resource.title}</p>
                        <span className="activity-date">
                          {resource.subject} • Semester {resource.semester}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <p>No saved resources yet.</p>
                    <button className="btn-browse-small" onClick={() => navigate('/resources')}>
                      Browse Resources
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="dashboard-section">
              <h2>Quick Links</h2>
              <div className="quick-links">
                <button
                  className="quick-link-btn"
                  onClick={() => navigate('/resources')}
                >
                  <span className="link-icon">🔍</span>
                  <span>Browse Resources</span>
                </button>
                <button
                  className="quick-link-btn"
                  onClick={() => navigate('/upload')}
                >
                  <span className="link-icon">📤</span>
                  <span>Upload Notes</span>
                </button>
                <button
                  className="quick-link-btn"
                  onClick={() => navigate('/announcements')}
                >
                  <span className="link-icon">📢</span>
                  <span>Announcements</span>
                </button>
                <button
                  className="quick-link-btn"
                  onClick={() => navigate('/profile')}
                >
                  <span className="link-icon">👤</span>
                  <span>My Profile</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
