import React, { useState } from 'react';
import './resolvedIssues.css';

const ResolvedIssues = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssue, setSelectedIssue] = useState(null);
  
  // Sample data - you can replace this with actual data from your API
  const resolvedIssues = [
    {
      id: 1,
      title: "Garbage not collected",
      location: "TVS Nagar, 7th Street, Korattur",
      priority: "Low",
      timeAgo: "20 mins ago",
      status: "Resolved"
    },
    {
      id: 2,
      title: "Garbage Disposal",
      location: "KK Nagar, 2nd Street, Madipakkam",
      priority: "Medium",
      timeAgo: "1 hour ago",
      status: "Resolved"
    },
    {
      id: 3,
      title: "Illegal Dumping",
      location: "Jaya Nagar, 2nd Street, Velachery",
      priority: "High",
      timeAgo: "45 mins ago",
      status: "Resolved"
    },
    {
      id: 4,
      title: "Dirty Tank",
      location: "Egmore, Chennai, Tamil Nadu 600008, India",
      priority: "Low",
      timeAgo: "9/9/2025, 1:35:38 PM",
      status: "Resolved"
    }
  ];

  const getPriorityBadgeClass = (priority) => {
    switch(priority.toLowerCase()) {
      case 'low': return 'badge-warning';
      case 'medium': return 'badge-orange';
      case 'high': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const handleFeedbackClick = (issue) => {
    setSelectedIssue(issue);
  };

  const filteredIssues = resolvedIssues.filter(issue =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="resolved-issues-container">
      <div className="main-content">
        {/* Header Section */}
        <div className="header-section mb-4">
          <div className="d-flex align-items-center mb-3">
            <div className="resolved-icon me-3">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="#4285F4" fillOpacity="0.1"/>
                <path d="M28 15L17 26L12 21" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h2 className="resolved-title mb-0">Resolved</h2>
              <p className="resolved-subtitle mb-0">Issues Resolved</p>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="issues-list">
          {filteredIssues.length > 0 ? (
            filteredIssues.map(issue => (
              <div key={issue.id} className="issue-card mb-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <div className="d-flex align-items-center">
                      <div className="issue-image me-3">
                        <div className="image-placeholder">
                          <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
                            <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
                          </svg>
                        </div>
                      </div>
                      <div className="issue-details">
                        <h5 className="issue-title mb-1">{issue.title}</h5>
                        <p className="issue-location mb-2">
                          <svg width="16" height="16" className="me-1" fill="#666">
                            <path d="M8 0C5.24 0 3 2.24 3 5c0 2.76 5 11 5 11s5-8.24 5-11c0-2.76-2.24-5-5-5zm0 7.5C6.62 7.5 5.5 6.38 5.5 5S6.62 2.5 8 2.5 10.5 3.62 10.5 5 9.38 7.5 8 7.5z"/>
                          </svg>
                          {issue.location}
                        </p>
                        <div className="d-flex align-items-center">
                          <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)} me-3`}>
                            {issue.priority}
                          </span>
                          <small className="text-muted">{issue.timeAgo}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="issue-actions">
                      <span className="status-badge resolved mb-2">
                        <span className="status-dot"></span>
                        Resolved
                      </span>
                      <button 
                        className="btn btn-link feedback-btn p-0"
                        onClick={() => handleFeedbackClick(issue)}
                      >
                        Feedback
                        <svg width="16" height="16" className="ms-1" fill="#4285F4">
                          <path d="M6 9L10 5L6 1" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted">No resolved reports found.</p>
          )}
        </div>
      </div>

      {/* Feedback Sidebar */}
      <div className="feedback-sidebar">
        <div className="sidebar-header mb-4">
          <div className="d-flex align-items-center mb-3">
            <h4 className="mb-0 me-2">Feedback</h4>
            <svg width="20" height="20" fill="#666" viewBox="0 0 20 20">
              <path d="M3 3h14a2 2 0 012 2v10a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2z"/>
            </svg>
          </div>
          
          {/* Search Bar */}
          <div className="search-container position-relative">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="search-icon position-absolute" width="20" height="20" fill="#999" viewBox="0 0 24 24">
              <path d="M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
            </svg>
          </div>
        </div>

        {/* Selected Issue Preview */}
        {selectedIssue && (
          <>
            <div className="selected-issue-card mb-3">
              <h6 className="issue-title mb-1">{selectedIssue.title}</h6>
              <p className="issue-location mb-2">{selectedIssue.location}</p>
              <div className="d-flex align-items-center">
                <span className={`badge priority-badge ${getPriorityBadgeClass(selectedIssue.priority)} me-3`}>
                  {selectedIssue.priority}
                </span>
                <small className="text-muted">{selectedIssue.timeAgo}</small>
              </div>
            </div>
            <div className="feedback-divider"></div>
          </>
        )}

        {/* No static feedback items */}
        {!selectedIssue && (
          <div className="no-feedback text-muted">Select an issue to view feedback.</div>
        )}
      </div>
    </div>
  );
};

export default ResolvedIssues;