// Dashboard.js (updated snippet for header with redesigned notification icon)
import React, { useState, useEffect } from 'react';
import InProgress from './InProgress';
import Unassigned from './Unassigned';
import Urgent from './Urgent';
import './Dashboard.css';
import Notifications from './Notifications';
import AnalyticsPage from './Analytics';


const API = "http://localhost:5000"; // ✅ added

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeNavItem, setActiveNavItem] = useState('Reports');
  const [activeFilter, setActiveFilter] = useState('Resolved');
  const [selectedIssue, setSelectedIssue] = useState(null);

  // ✅ State for issues fetched from backend
  const [issues, setIssues] = useState([]);

  // 🔥 Fetch data dynamically from backend (reports collection in "civeye")
  useEffect(() => {
    const loadIssues = () => {
      fetch(`${API}/getReports`)
        .then((res) => res.json())
        .then((data) => {
          const formatted = data.map((report, index) => ({
            id: report._id || index,
            title: report.category || 'Unknown',
            location: report.location?.address || 'No address',
            priority: report.priority || 1,
            timeAgo: new Date(report.createdAt).toLocaleString(),
            status: report.status || 'pending',
          }));
          setIssues(formatted);
        })
        .catch((err) => console.error('❌ Error fetching reports:', err));
    };

    // initial load
    loadIssues();

    // ✅ refresh counts/list when any page updates a report
    const onCountsUpdated = () => loadIssues();
    window.addEventListener('reports:counts-updated', onCountsUpdated);

    return () => window.removeEventListener('reports:counts-updated', onCountsUpdated);
  }, []);

  const getPriorityBadgeClass = (priority) => {
    const p = typeof priority === 'string' ? priority.toLowerCase() : priority;
    switch (p) {
      case 'low':
      case 1: return 'badge-warning';
      case 'medium':
      case 2: return 'badge-orange';
      case 'high':
      case 3: return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  // ✅ Filter issues based on active tab + search
  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      (activeFilter === 'Resolved' && issue.status === 'resolved') ||
      (activeFilter === 'Inprogress' && issue.status === 'in-progress') ||
      (activeFilter === 'Urgent' && issue.status === 'pending' && issue.priority >= 3) ||
      (activeFilter === 'Unassigned' && issue.status === 'pending');
    return matchesSearch && matchesFilter;
  });

  const handleFeedbackClick = (issue) => {
    setSelectedIssue(issue);
  };

  const navItems = [
    { name: 'Dashboard', icon: '📊', path: '/dashboard' },
    { name: 'Reports', icon: '📋', path: '/reports' },
    { name: 'Analytics', icon: '📈', path: '/analytics' },
    { name: 'Delayed Issues', icon: '⏰', path: '/delayed' },
    { name: 'Map View', icon: '🗺', path: '/map' },
    { name: 'Notification', icon: '🔔', path: '/notifications' },
    { name: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  // ✅ Update counts
  const filterTabs = [
    { name: 'Resolved', count: issues.filter(i => i.status === 'resolved').length, color: '#4285f4' },
    { name: 'Inprogress', count: issues.filter(i => i.status === 'in-progress').length, color: '#ffc107' },
    { name: 'Urgent', count: issues.filter(i => i.status === 'pending' && i.priority >= 3).length, color: '#dc3545' },
    { name: 'Unassigned', count: issues.filter(i => i.status === 'pending').length, color: '#6c757d' },
  ];

  const renderStars = (rating) =>
    [...Array(5)].map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ));

  // ✅ Main Content Renderer
  const renderMainContent = () => {
      if (activeNavItem === 'Analytics') {
    // Show your analytics page full-width in the main content area
    return (
      <div className="analytics-host">
        <AnalyticsPage />
      </div>
    );
  }
    if (activeNavItem === 'Notification') return <Notifications />;
    if (activeFilter === 'Inprogress') return <InProgress />;
    if (activeFilter === 'Unassigned') return <Unassigned />;
    if (activeFilter === 'Urgent') return <Urgent />;

    return (
      <div className="content-area">
        <div className="resolved-issues-section">
          <div className="section-header">
            <div className="d-flex align-items-center mb-3">
              <div className="resolved-icon me-3">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#4285F4" fillOpacity="0.1" />
                  <path d="M28 15L17 26L12 21" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h2 className="section-title mb-0">Resolved</h2>
                <p className="section-subtitle mb-0">Issues Resolved</p>
              </div>
            </div>
          </div>

          <div className="issues-list">
            {filteredIssues.length > 0 ? (
              filteredIssues.map((issue) => (
                <div key={issue.id} className="issue-card mb-3">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <div className="d-flex align-items-center">
                        <div className="issue-details">
                          <h5 className="issue-title mb-1">{issue.title}</h5>
                          <p className="issue-location mb-2">{issue.location}</p>
                          <div className="d-flex align-items-center">
                            <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)} me-3`}>
                              {typeof issue.priority === 'number'
                                ? (issue.priority === 1 ? 'Low' : issue.priority === 2 ? 'Medium' : 'High')
                                : issue.priority}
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

        <aside className="feedback-sidebar">
          <div className="sidebar-header mb-4">
            <div className="d-flex align-items-center mb-3">
              <h4 className="mb-0 me-2">Feedback</h4>
              <svg width="20" height="20" fill="#666" viewBox="0 0 20 20">
                <path d="M3 3h14a2 2 0 012 2v10a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2z" />
              </svg>
            </div>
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

          {selectedIssue && (
            <>
              <div className="selected-issue-card mb-3">
                <div className="issue-title">{selectedIssue.title}</div>
                <div className="issue-location">{selectedIssue.location}</div>
                <div className="d-flex align-items-center">
                  <span className={`badge priority-badge ${getPriorityBadgeClass(selectedIssue.priority)} me-3`}>
                    {typeof selectedIssue.priority === 'number'
                      ? (selectedIssue.priority === 1 ? 'Low' : selectedIssue.priority === 2 ? 'Medium' : 'High')
                      : selectedIssue.priority}
                  </span>
                  <small className="text-muted">{selectedIssue.timeAgo}</small>
                </div>
              </div>
              <div className="feedback-divider"></div>
            </>
          )}

          {!selectedIssue && (
            <div className="no-feedback text-muted">Select an issue to view feedback.</div>
          )}
        </aside>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      {/* Header with Redesigned Notification Icon */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <button className="menu-toggle">
              <span></span><span></span><span></span>
            </button>
          </div>
          <h1 className="app-title">CivEye</h1>
          <div className="header-right">
            <div className="notification-icon">
              {/* Bell SVG */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Bell body */}
                <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" 
                      stroke="white" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
                {/* Bell clapper */}
                <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" 
                      stroke="white" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
                
                {/* Sound wave lines - Left side */}
                <path d="M2 10C2 10 2.5 9 2.5 8" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
                <path d="M1 12C1 12 1.5 10.5 1.5 9" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
                
                {/* Sound wave lines - Right side */}
                <path d="M22 10C22 10 21.5 9 21.5 8" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
                <path d="M23 12C23 12 22.5 10.5 22.5 9" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"/>
              </svg>
              <span className="notification-badge">1</span>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="user-profile">
            <div className="user-avatar"><div className="avatar-placeholder">AR</div></div>
            <div className="user-info">
              <h3>Arvind Ravi</h3>
              <p>Edit Profile</p>
            </div>
          </div>

          <nav className="nav-menu">
            {navItems.map((item) => (
              <button
                key={item.name}
                className={`nav-item ${activeNavItem === item.name ? 'active' : ''}`}
                onClick={() => setActiveNavItem(item.name)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        {/* Main Content */}
<main className="main-content">
  {activeNavItem !== 'Analytics' && (
    <div className="stats-grid">
      {filterTabs.map((tab) => (
        <div
          key={tab.name}
          className={`stat-card ${tab.name.toLowerCase().replace('-', '_')}-card ${activeFilter === tab.name ? 'active' : ''}`}
          onClick={() => setActiveFilter(tab.name)}
        >
          <div className="stat-icon" style={{ backgroundColor: `${tab.color}20` }}>
            {tab.name === 'Resolved' && <span>✔️</span>}
            {tab.name === 'Inprogress' && <span>⏳</span>}
            {tab.name === 'Urgent' && <span>⚠️</span>}
            {tab.name === 'Unassigned' && <span>📂</span>}
          </div>
          <div className="stat-content">
            <div className="stat-label">{tab.name}</div>
            <div className="stat-number">{tab.count}</div>
          </div>
        </div>
      ))}
    </div>
  )}

  {renderMainContent()}
</main>

      </div>
    </div>
  );
};

export default Dashboard;
