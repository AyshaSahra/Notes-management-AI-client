import './FilterPanel.css';

const FilterPanel = ({
  selectedSemester,
  selectedType,
  selectedSubject,
  sortBy,
  onSemesterChange,
  onTypeChange,
  onSubjectChange,
  onSortChange,
  semesters,
  types,
  subjects
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label>Semester</label>
        <select value={selectedSemester} onChange={(e) => onSemesterChange(e.target.value)}>
          {semesters.map((semester) => (
            <option key={semester} value={semester}>
              {semester}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Type</label>
        <select value={selectedType} onChange={(e) => onTypeChange(e.target.value)}>
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Subject</label>
        <select value={selectedSubject} onChange={(e) => onSubjectChange(e.target.value)}>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="recent">Most Recent</option>
          <option value="downloads">Most Downloaded</option>
          <option value="saves">Most Saved</option>
          <option value="title">Title (A-Z)</option>
        </select>
      </div>
    </div>
  );
};

export default FilterPanel;
