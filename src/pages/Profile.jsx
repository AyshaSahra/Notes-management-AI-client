import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, isAuthenticated, updateProfile, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Refresh user data when component mounts
    refreshUser();
  }, [isAuthenticated, navigate, refreshUser]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  if (!isAuthenticated || !user) {
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const result = await updateProfile(formData);
      if (result.success) {
        setIsEditing(false);
        setMessage('Profile updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(result.error || 'Failed to update profile');
      }
    } catch (error) {
      setMessage('An error occurred while updating profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
    });
    setIsEditing(false);
    setMessage('');
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account information</p>
      </div>

      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large" style={{ 
              backgroundColor: '#3498db', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '3rem',
              color: 'white',
              fontWeight: 'bold'
            }}>
              {user.name?.charAt(0).toUpperCase() || '?'}
            </div>
            <h2>{user.name}</h2>
            <p className="profile-role">{user.role === 'admin' ? '👨‍💼 Admin' : '👨‍🎓 Student'}</p>
            <p className="profile-member-since">
              Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>

          <div className="profile-stats-section">
            <h3>Statistics</h3>
            <div className="profile-stat">
              <span className="stat-label">📤 Uploads</span>
              <span className="stat-value">{user.myUploads || 0}</span>
            </div>
            <div className="profile-stat">
              <span className="stat-label">💾 Saved</span>
              <span className="stat-value">{user.savedResources?.length || 0}</span>
            </div>
            <div className="profile-stat">
              <span className="stat-label">⭐ Points</span>
              <span className="stat-value">{(user.myUploads || 0) * 10}</span>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-section">
            <div className="section-header">
              <h2>Personal Information</h2>
              {!isEditing ? (
                <button className="btn-edit" onClick={() => setIsEditing(true)}>
                  ✏️ Edit Profile
                </button>
              ) : null}
              {message && (
                <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                  {message}
                </div>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>



                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={handleCancel} disabled={isLoading}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-save" disabled={isLoading}>
                    {isLoading ? 'Saving...' : '💾 Save Changes'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-info">
                <div className="info-item">
                  <span className="info-label">Full Name</span>
                  <span className="info-value">{user.name}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email Address</span>
                  <span className="info-value">{user.email}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">Account Type</span>
                  <span className="info-value">
                    {user.role === 'admin' ? 'Administrator' : 'Student'}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="profile-section">
            <h2>Account Actions</h2>
            <div className="action-buttons">
              <button className="action-button" onClick={() => navigate('/dashboard')}>
                <span className="action-icon">📊</span>
                <div className="action-content">
                  <h4>View Dashboard</h4>
                  <p>Check your stats and activity</p>
                </div>
              </button>

              <button className="action-button" onClick={() => navigate('/resources')}>
                <span className="action-icon">📚</span>
                <div className="action-content">
                  <h4>Browse Resources</h4>
                  <p>Explore study materials</p>
                </div>
              </button>

              {user.role === 'student' && (
                <button className="action-button" onClick={() => navigate('/upload')}>
                  <span className="action-icon">📤</span>
                  <div className="action-content">
                    <h4>Upload Notes</h4>
                    <p>Share your study materials</p>
                  </div>
                </button>
              )}

              <button className="action-button danger">
                <span className="action-icon">🔒</span>
                <div className="action-content">
                  <h4>Change Password</h4>
                  <p>Update your security credentials</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
