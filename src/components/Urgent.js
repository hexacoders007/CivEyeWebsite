import React, { useState, useEffect } from 'react';
import ETA from './eta';
import './Urgent.css';

const Urgent = () => {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [activeTab, setActiveTab] = useState('Today');
  const [urgentIssues, setUrgentIssues] = useState([]);

  // ✅ Fetch urgent issues dynamically
  useEffect(() => {
    fetch("http://localhost:5000/getUrgentReports")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((report) => ({
          id: report._id,
          title: report.category || "Unknown Issue",
          location: report.location?.address || "No address available",
          priority:
            report.priority >= 3 ? "High" :
            report.priority === 2 ? "Medium" : "Low",
          timeAgo: new Date(report.createdAt).toLocaleString(),
          status: report.status,
          image: report.imageUrl
        }));
        setUrgentIssues(formatted);
      })
      .catch((err) => console.error("❌ Error fetching urgent reports:", err));
  }, []);

  const getStatusBadgeClass = (status) => {
    const s = (status || 'pending').toLowerCase();
    switch (s) {
      case 'pending': return 'status-pending';
      case 'resolved': return 'status-resolved';
      case 'in-progress': return 'status-in-progress';
      case 'urgent': return 'status-urgent';
      default: return 'status-pending';
    }
  };

  const handleAssign = (issue) => {
    setSelectedIssue(issue);
    setIsAssignModalOpen(true);
  };

  const handleAssignComplete = ({workers, time}) => {
    alert(`Assigned ${workers.length} worker(s) to "${selectedIssue.title}" with ETA ${time}`);
    setIsAssignModalOpen(false);
  };

  // ✅ Define getPriorityBreakdown dynamically based on activeTab
  const getPriorityBreakdown = () => {
    const data = {
      Today: [
        { priority: 'High', resolved: 2, total: 3, color: '#dc3545' },
        { priority: 'Medium', resolved: 3, total: 5, color: '#ffc107' },
        { priority: 'Low', resolved: 8, total: 10, color: '#28a745' },
      ],
      '7 Days': [
        { priority: 'High', resolved: 12, total: 18, color: '#dc3545' },
        { priority: 'Medium', resolved: 15, total: 22, color: '#ffc107' },
        { priority: 'Low', resolved: 20, total: 25, color: '#28a745' },
      ],
      'All Time': [
        { priority: 'High', resolved: 80, total: 100, color: '#dc3545' },
        { priority: 'Medium', resolved: 120, total: 150, color: '#ffc107' },
        { priority: 'Low', resolved: 200, total: 250, color: '#28a745' },
      ]
    };
    return data[activeTab] || [];
  };

  // ✅ Define getCurrentPerformanceData to match priority breakdown for correlation
  const getCurrentPerformanceData = () => {
    const breakdown = getPriorityBreakdown();
    return breakdown.map(item => ({
      period: item.priority,
      resolved: item.resolved,
      color: item.color
    }));
  };

  // ✅ Define getMaxValue
  const getMaxValue = () => {
    const data = getCurrentPerformanceData();
    return Math.max(...data.map(d => d.resolved), 1);
  };

  // ✅ Dynamic Y-axis ticks based on max value (for better scaling)
  const getYTicks = () => {
    const max = getMaxValue();
    const ticks = [];
    for (let i = 0; i <= 5; i++) {
      const value = Math.round((i / 5) * max);
      ticks.push(value);
    }
    return ticks;
  };

  return (
    <div className="content-area">
      {/* Left: Priority Issues Section */}
      <div className="priority-issues-section">
        <div className="section-header">
          <div className="d-flex align-items-center mb-3">
            <div className="priority-icon me-3">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="#DC3545" fillOpacity="0.1"/>
                <path d="M20 8L22 18H18L20 8Z" fill="#DC3545"/>
                <circle cx="20" cy="26" r="2" fill="#DC3545"/>
              </svg>
            </div>
            <div>
              <h2 className="section-title mb-0">Priority issues</h2>
              <p className="section-subtitle mb-0">resolve the urgent issues</p>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="issues-list">
          {urgentIssues.length > 0 ? (
            urgentIssues.map(issue => (
              <div key={issue.id} className="issue-card mb-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <div className="d-flex align-items-center">
                      <div className="issue-image me-3">
                        {issue.image ? (
                          <img 
                            src={issue.image} 
                            alt={issue.title}
                            className="issue-img"
                          />
                        ) : (
                          <div className="image-placeholder" style={{ width: '80px', height: '60px' }}>
                            <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
                              <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="issue-details">
                        <h5 className="issue-title mb-1">{issue.title}</h5>
                        <p className="issue-location mb-2">{issue.location}</p>
                        <div className="d-flex align-items-center">
                          <button 
                            className="btn btn-assign me-2"
                            onClick={() => handleAssign(issue)}
                          >
                            Assign +
                          </button>
                          <small className="text-muted">{issue.timeAgo}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="issue-actions">
                      <span className={`status-badge ${getStatusBadgeClass(issue.status)}`}>
                        {(issue.status || 'pending')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted">No urgent reports found.</p>
          )}
        </div>
      </div>

      {/* Right: Department Performance Sidebar */}
      <aside className="department-performance-sidebar">
        <div className="sidebar-header mb-4">
          <h4 className="sidebar-title">Department Performance</h4>
          
          {/* Tab Navigation */}
          <div className="tab-navigation">
            {['Today', '7 Days', 'All Time'].map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <p className="performance-subtitle">
            Resolved issues by priority for {activeTab.toLowerCase()}.
          </p>
        </div>

        {/* Chart Section */}
        <div className="chart-section mb-4">
          <div className="chart-container">
            <svg viewBox="0 0 300 160" className="performance-chart">
              {/* Chart bars */}
              {getCurrentPerformanceData().map((item, index) => {
                const maxValue = getMaxValue();
                const barHeight = (item.resolved / maxValue) * 100;
                return (
                  <g key={item.period}>
                    <rect
                      x={40 + index * 80}
                      y={140 - barHeight}
                      width={50}
                      height={barHeight}
                      fill={item.color}
                      rx="4"
                    />
                    <text
                      x={65 + index * 80}
                      y={155}
                      textAnchor="middle"
                      fontSize="12"
                      fill="#666"
                    >
                      {item.period}
                    </text>
                    <text
                      x={65 + index * 80}
                      y={135 - barHeight}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#333"
                      fontWeight="600"
                    >
                      {item.resolved}
                    </text>
                  </g>
                );
              })}
              {/* Y-axis labels - dynamic ticks */}
              {getYTicks().map((value) => {
                const percentage = (value / getMaxValue()) * 100;
                return (
                  <g key={value}>
                    <text x="25" y={145 - percentage} fontSize="10" fill="#666">
                      {value}
                    </text>
                    <line x1="35" y1={140 - percentage} x2="280" y2={140 - percentage} stroke="#f0f0f0" strokeWidth="1"/>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Priority Breakdown Section */}
        <div className="priority-breakdown-section">
          <div className="priority-breakdown-list">
            {getPriorityBreakdown().map((item, index) => (
              <div key={index} className="priority-item mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="priority-label">{item.priority}</span>
                  <span className="priority-stats">{item.resolved}/{item.total} resolved</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar"
                    style={{ 
                      backgroundColor: item.color,
                      width: `${(item.resolved / item.total) * 100}%`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Assignment Modal */}
      <ETA
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        issueTitle={selectedIssue?.title}
        onAssignComplete={handleAssignComplete}
      />
    </div>
  );
};

export default Urgent;
