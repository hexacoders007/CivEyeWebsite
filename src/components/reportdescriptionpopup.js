import React from 'react';
import './reportdescriptionpopup.css';

const ReportDescription = ({ 
  onClose, 
  reportData = null 
}) => {
  // Default report data (you can pass this as props)
  const defaultReportData = {
    id: "REP001",
    title: "Garbage Disposal",
    image: "/api/placeholder/400/300", // Replace with actual image URL
    dateTime: "04/09/2025 09:54 AM",
    location: "TVS Nagar, 7th Cross Street, Korattur, Chennai",
    priority: "Low",
    reportedBy: "Vijolin",
    description: "There is garbage lying around in the street and it smells bad. It needs to be resolved quickly."
  };

  const report = reportData || defaultReportData;

  const getPriorityBadgeClass = (priority) => {
    switch(priority.toLowerCase()) {
      case 'low': return 'priority-low';
      case 'medium': return 'priority-medium';
      case 'high': return 'priority-high';
      default: return 'priority-low';
    }
  };

  const handleImageClick = () => {
    // Open image in full screen or lightbox
    console.log('Opening image in full view');
    // You can implement image lightbox functionality here
  };

  const handleLocationClick = () => {
    // Open location in maps
    console.log('Opening location in maps');
    // You can implement Google Maps integration here
  };

  return (
    <div className="report-description-container">
      {/* Background overlay */}
      <div className="report-overlay" onClick={onClose}></div>
      
      {/* Report Modal */}
      <div className="report-modal">
        {/* Modal Header */}
        <div className="report-header">
          <h2 className="report-title">Report Description</h2>
          <button className="report-close-btn" onClick={onClose}>
            <svg width="24" height="24" fill="#dc3545" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="report-content">
          {/* Left Section - Image */}
          <div className="image-section">
            <div className="report-image-container" onClick={handleImageClick}>
              <img 
                src={report.image} 
                alt={report.title}
                className="report-image"
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNzUgMTI1SDIyNVYxNzVIMTc1VjEyNVoiIGZpbGw9IiM5Q0E0QUYiLz4KPHBhdGggZD0iTTE1MCAyMDBIMjUwVjE4MEgxNTBWMjAwWiIgZmlsbD0iIzlDQTRBRiIvPgo8L3N2Zz4K';
                }}
              />
              <div className="image-overlay">
                <svg width="32" height="32" fill="rgba(255,255,255,0.8)" viewBox="0 0 24 24">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L11 9V7L21 9ZM1 9V7L7 1L11 5V7L1 9Z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right Section - Details */}
          <div className="details-section">
            {/* Date & Time */}
            <div className="detail-group">
              <h3 className="detail-label">Date&Time :</h3>
              <p className="detail-value">{report.dateTime}</p>
            </div>

            {/* Location */}
            <div className="detail-group">
              <h3 className="detail-label">Location :</h3>
              <div className="location-container" onClick={handleLocationClick}>
                <p className="detail-value location-text">{report.location}</p>
                <div className="location-icon">
                  <svg width="20" height="20" fill="#4285f4" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Priority */}
            <div className="detail-group">
              <h3 className="detail-label">Priority :</h3>
              <span className={`priority-badge ${getPriorityBadgeClass(report.priority)}`}>
                {report.priority}
              </span>
            </div>
          </div>
        </div>

        {/* Issue Title */}
        <div className="issue-title-section">
          <h1 className="issue-title">{report.title}</h1>
        </div>

        {/* Reported By */}
        <div className="reported-by-section">
          <h3 className="reported-by-label">Reported by :</h3>
          <p className="reported-by-value">{report.reportedBy}</p>
        </div>

        {/* Description */}
        <div className="description-section">
          <h3 className="description-label">Description :</h3>
          <p className="description-text">{report.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ReportDescription;