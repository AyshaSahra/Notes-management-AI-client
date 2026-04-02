import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subjects, resourceTypes, semesters } from '../data/dummyData';
import { useAuth } from '../context/AuthContext';
import './UploadNotes.css';

const UploadNotes = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    type: '',
    semester: '',
    tags: '',
    file: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      file: e.target.files[0],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      alert('Please login to upload resources');
      navigate('/login');
      return;
    }

    alert('Resource uploaded successfully!');
    navigate('/resources');
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1>Upload Study Material</h1>
        <p>Share your knowledge and help fellow students</p>
      </div>

      <div className="upload-container">
        <div className="upload-info-section">
          <h2>📤 Upload Guidelines</h2>
          <div className="guideline-card">
            <h3>✅ What to Upload</h3>
            <ul>
              <li>Well-organized lecture notes</li>
              <li>Previous year question papers</li>
              <li>Study guides and cheat sheets</li>
              <li>Lab manuals and reports</li>
              <li>Tutorial solutions</li>
            </ul>
          </div>

          <div className="guideline-card">
            <h3>❌ What NOT to Upload</h3>
            <ul>
              <li>Copyrighted material without permission</li>
              <li>Incomplete or poorly formatted content</li>
              <li>Irrelevant or spam content</li>
              <li>Files with viruses or malware</li>
            </ul>
          </div>

          <div className="guideline-card benefit-card">
            <h3>🎁 Benefits</h3>
            <ul>
              <li>Earn contribution points</li>
              <li>Help your peers succeed</li>
              <li>Build your academic reputation</li>
              <li>Access premium features</li>
            </ul>
          </div>
        </div>

        <div className="upload-form-section">
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label htmlFor="title">
                Resource Title <span className="required">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Data Structures - Complete Notes"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">
                Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide a detailed description of the resource..."
                rows="5"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="subject">
                  Subject <span className="required">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Subject</option>
                  {subjects.slice(1).map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="type">
                  Resource Type <span className="required">*</span>
                </label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  {resourceTypes.slice(1).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="semester">
                Semester <span className="required">*</span>
              </label>
              <select
                id="semester"
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                required
              >
                <option value="">Select Semester</option>
                {semesters.slice(1).map((semester) => (
                  <option key={semester} value={semester}>
                    {semester}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tags">Tags (comma-separated)</label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g., algorithms, programming, sorting"
              />
            </div>

            <div className="form-group file-upload-group">
              <label htmlFor="file">
                Upload File <span className="required">*</span>
              </label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="file"
                  name="file"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  required
                />
                <div className="file-upload-label">
                  {formData.file ? (
                    <>
                      <span className="file-icon">📄</span>
                      <span className="file-name">{formData.file.name}</span>
                    </>
                  ) : (
                    <>
                      <span className="upload-icon">📁</span>
                      <span>Click to browse or drag and drop</span>
                      <span className="file-formats">
                        Supported: PDF, DOC, DOCX, PPT, PPTX
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate('/resources')}
              >
                Cancel
              </button>
              <button type="submit" className="btn-submit">
                📤 Upload Resource
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadNotes;
