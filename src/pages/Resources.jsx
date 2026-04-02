import { useState, useEffect } from 'react';
import { resources, subjects, resourceTypes, semesters } from '../data/dummyData';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import ResourceCard from '../components/ResourceCard';
import './Resources.css';

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('All Semesters');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [sortBy, setSortBy] = useState('recent');
  const [filteredResources, setFilteredResources] = useState(resources);

  useEffect(() => {
    let filtered = [...resources];

    if (searchTerm) {
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          resource.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    if (selectedSemester !== 'All Semesters') {
      const semesterNum = parseInt(selectedSemester.split(' ')[1]);
      filtered = filtered.filter((resource) => resource.semester === semesterNum);
    }

    if (selectedType !== 'All Types') {
      filtered = filtered.filter((resource) => resource.type === selectedType);
    }

    if (selectedSubject !== 'All Subjects') {
      filtered = filtered.filter((resource) => resource.subject === selectedSubject);
    }

    switch (sortBy) {
      case 'downloads':
        filtered.sort((a, b) => b.downloads - a.downloads);
        break;
      case 'saves':
        filtered.sort((a, b) => b.saves - a.saves);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        filtered.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
    }

    setFilteredResources(filtered);
  }, [searchTerm, selectedSemester, selectedType, selectedSubject, sortBy]);

  return (
    <div className="resources-page">
      <div className="resources-header">
        <h1>Browse Resources</h1>
        <p>Find the perfect study materials for your needs</p>
      </div>

      <div className="resources-container">
        <div className="search-section">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <FilterPanel
          selectedSemester={selectedSemester}
          selectedType={selectedType}
          selectedSubject={selectedSubject}
          sortBy={sortBy}
          onSemesterChange={setSelectedSemester}
          onTypeChange={setSelectedType}
          onSubjectChange={setSelectedSubject}
          onSortChange={setSortBy}
          semesters={semesters}
          types={resourceTypes}
          subjects={subjects}
        />

        <div className="results-info">
          <p>
            Showing <strong>{filteredResources.length}</strong> resources
          </p>
        </div>

        {filteredResources.length > 0 ? (
          <div className="resources-grid">
            {filteredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No Resources Found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
