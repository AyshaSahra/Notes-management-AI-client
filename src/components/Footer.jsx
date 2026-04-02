import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>📚 StudyShare</h3>
          <p>Your one-stop platform for sharing and accessing study materials with fellow students.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/resources">Resources</Link></li>
            <li><Link to="/announcements">Announcements</Link></li>
            <li><Link to="/upload">Upload Notes</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Resources</h4>
          <ul>
            <li><Link to="/resources">Browse All</Link></li>
            <li><Link to="/dashboard">My Dashboard</Link></li>
            <li><Link to="/profile">My Profile</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">📷</a>
            <a href="#" className="social-icon">💼</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 StudyShare. All rights reserved. Made with ❤️ for students.</p>
      </div>
    </footer>
  );
};

export default Footer;
