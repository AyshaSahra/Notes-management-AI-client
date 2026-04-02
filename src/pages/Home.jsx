import { useNavigate } from 'react-router-dom';
import { resources, announcements } from '../data/dummyData';
import ResourceCard from '../components/ResourceCard';
import AnnouncementCard from '../components/AnnouncementCard';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const featuredResources = resources.slice(0, 3);
  const latestAnnouncements = announcements.slice(0, 2);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">StudyShare</span>
          </h1>
          <p className="hero-subtitle">
            Your one-stop platform for sharing and accessing quality study materials
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Resources</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Subjects</span>
            </div>
          </div>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/resources')}>
              Browse Resources
            </button>
            <button className="btn-secondary" onClick={() => navigate('/upload')}>
              Upload Notes
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-card card-1">📚</div>
          <div className="floating-card card-2">🎓</div>
          <div className="floating-card card-3">💡</div>
          <div className="floating-card card-4">✏️</div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Why Choose StudyShare?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Easy Search</h3>
            <p>Quickly find the resources you need with our powerful search and filter system</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📤</div>
            <h3>Share & Earn</h3>
            <p>Upload your notes and help fellow students while earning contribution points</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Quality Content</h3>
            <p>All resources are reviewed to ensure high quality and accuracy</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>24/7 Access</h3>
            <p>Access study materials anytime, anywhere from any device</p>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Resources</h2>
          <button className="btn-view-all" onClick={() => navigate('/resources')}>
            View All →
          </button>
        </div>
        <div className="resources-grid">
          {featuredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </section>

      <section className="announcements-section">
        <div className="section-header">
          <h2 className="section-title">Latest Announcements</h2>
          <button className="btn-view-all" onClick={() => navigate('/announcements')}>
            View All →
          </button>
        </div>
        <div className="announcements-grid">
          {latestAnnouncements.map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of students sharing and learning together</p>
        <button className="btn-cta" onClick={() => navigate('/register')}>
          Create Free Account
        </button>
      </section>
    </div>
  );
};

export default Home;
