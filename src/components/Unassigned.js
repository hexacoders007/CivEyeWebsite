// // Unassigned.js
// import React, { useState, useEffect } from 'react';
// import ETA from './eta';
// import ReportDescription from './reportdescriptionpopup';
// import './Unassigned.css';

// const Unassigned = () => {  
//   const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
//   const [isReportModalOpen, setIsReportModalOpen] = useState(false);
//   const [selectedIssue, setSelectedIssue] = useState(null);
//   const [unassignedIssues, setUnassignedIssues] = useState([]);

//   // Fetch pending issues from backend
//   useEffect(() => {
//     fetch("http://localhost:5000/getPendingReports")
//       .then((res) => res.json())
//       .then((data) => {
//         const formatted = data.map((report) => ({
//           id: report._id,
//           title: report.category || "Unknown Issue",
//           location: report.location?.address || "No address available",
//           priority:
//             report.priority === 1
//               ? "Low"
//               : report.priority === 2
//               ? "Medium"
//               : "High",
//           timeAgo: new Date(report.createdAt).toLocaleString(),
//           status: report.status,
//           image: report.imageUrl,
//           dateTime: new Date(report.createdAt).toLocaleString(),
//           reportedBy: report.userMobile || "Anonymous",
//           description: report.description || "No description provided."
//         }));
//         setUnassignedIssues(formatted);
//       })
//       .catch((err) => console.error("Error fetching pending reports:", err));
//   }, []);

//   // Recent actions data (static for now)
//   const recentActions = [
//     { id: "#102", assignedTo: "Arvind Ravi", timeAgo: "10 mins ago" },
//     { id: "#204", assignedTo: "Arun Prakash", timeAgo: "40 mins ago" },
//     { id: "#517", assignedTo: "Aryan Sai Venkat", timeAgo: "1 hrs ago" },
//     { id: "#303", assignedTo: "Sam", timeAgo: "2 hrs ago" }
//   ];

//   // Chart data placeholder (static for now)
//   const issueSummaryData = [
//     { priority: 'Low', count: 6, color: '#7DD3C0' },
//     { priority: 'Medium', count: 8, color: '#45B7D1' },
//     { priority: 'High', count: 2, color: '#2E5984' }
//   ];

//   const getPriorityBadgeClass = (priority) => {
//     switch(priority.toLowerCase()) {
//       case 'low': return 'badge-warning';
//       case 'medium': return 'badge-orange';
//       case 'high': return 'badge-danger';
//       default: return 'badge-secondary';
//     }
//   };

//   const handleAssign = (issue) => {
//     setSelectedIssue(issue);
//     setIsAssignModalOpen(true);
//   };

//   const handleAssignComplete = ({workers, time}) => {
//     console.log(`Assigned ${workers.length} workers to issue ${selectedIssue.id} with ETA ${time}`);
//     alert(`Successfully assigned ${workers.length} worker(s) to "${selectedIssue.title}" with ETA ${time}`);
//     setIsAssignModalOpen(false);
//   };

//   const handleViewDescription = (issue) => {
//     setSelectedIssue(issue);
//     setIsReportModalOpen(true);
//   };

//   return (
//     <div className="content-area">
//       {/* Main Unassigned Issues Section */}
//       <div className="unassigned-issues-section">
//         <div className="section-header">
//           <div className="d-flex align-items-center mb-3">
//             <div className="unassigned-icon me-3">
//               <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
//                 <circle cx="20" cy="20" r="18" fill="#6C757D" fillOpacity="0.1"/>
//                 <path d="M12 18h16M12 22h16" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
//                 <circle cx="8" cy="18" r="2" fill="#6C757D"/>
//                 <circle cx="8" cy="22" r="2" fill="#6C757D"/>
//               </svg>
//             </div>
//             <div>
//               <h2 className="section-title mb-0">Unassigned issues</h2>
//               <p className="section-subtitle mb-0">assign workforce to the issues</p>
//             </div>
//           </div>
//         </div>

//         {/* Issues List */}
//         <div className="issues-list">
//           {unassignedIssues.length > 0 ? (
//             unassignedIssues.map(issue => (
//               <div key={issue.id} className="issue-card mb-3">
//                 <div className="row align-items-center">
//                   <div className="col-md-8">
//                     <div className="d-flex align-items-center">
//                       <div className="issue-image me-3">
//                         {issue.image ? (
//                           <img src={issue.image} alt={issue.title} width="60" height="60" />
//                         ) : (
//                           <div className="image-placeholder">
//                             <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
//                               <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
//                             </svg>
//                           </div>
//                         )}
//                       </div>
//                       <div className="issue-details">
//                         <h5 className="issue-title mb-1">{issue.title}</h5>
//                         <p className="issue-location mb-2">{issue.location}</p>
//                         <div className="d-flex align-items-center">
//                           <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)} me-3`}>
//                             {issue.priority}
//                           </span>
//                           <button 
//                             className="btn btn-assign me-2"
//                             onClick={() => handleAssign(issue)}
//                           >
//                             Assign
//                           </button>
//                           <small className="text-muted">{issue.timeAgo}</small>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-md-4 text-end">
//                     <div className="issue-actions">
//                       <span className="status-badge pending mb-2">
//                         Pending
//                       </span>
//                       <button 
//                         className="btn btn-link more-details-btn p-0"
//                         onClick={() => handleViewDescription(issue)}
//                       >
//                         View Description
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-muted">No pending/unassigned reports found.</p>
//           )}
//         </div>
//       </div>

//       {/* Issue Summary Sidebar */}
//       <div className="issue-summary-sidebar">
//         <div className="sidebar-header mb-4">
//           <h4 className="sidebar-title">Issue Summary</h4>
//         </div>

//         {/* Chart Section */}
//         <div className="chart-section mb-4">
//           <div className="chart-container">
//             <svg viewBox="0 0 220 120" className="priority-chart">
//               {issueSummaryData.map((item, index) => (
//                 <g key={item.priority}>
//                   <rect
//                     x={50 + index * 50}
//                     y={100 - (item.count * 8)}
//                     width={30}
//                     height={item.count * 8}
//                     fill={item.color}
//                     rx="4"
//                   />
//                   <text
//                     x={65 + index * 50}
//                     y={115}
//                     textAnchor="middle"
//                     fontSize="10"
//                     fill="#666"
//                   >
//                     {item.priority}
//                   </text>
//                 </g>
//               ))}
//               <text x="35" y="20" fontSize="8" fill="#666">8</text>
//               <text x="35" y="40" fontSize="8" fill="#666">6</text>
//               <text x="35" y="60" fontSize="8" fill="#666">4</text>
//               <text x="35" y="80" fontSize="8" fill="#666">2</text>
//               <text x="35" y="100" fontSize="8" fill="#666">0</text>
//             </svg>
//           </div>
          
//           <div className="chart-legend mt-3">
//             {issueSummaryData.map(item => (
//               <div key={item.priority} className="legend-item d-flex align-items-center mb-1">
//                 <div 
//                   className="legend-color me-2"
//                   style={{ backgroundColor: item.color }}
//                 ></div>
//                 <span className="legend-text">{item.priority}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Recent Actions Section - Updated to match the image */}
//         <div className="recent-actions-section">
//           <h5 className="recent-actions-title">Recent Actions</h5>
//           <div className="recent-actions-list">
//             {recentActions.map((action, index) => (
//               <div key={index} className="recent-action-item">
//                 <div className="action-info">
//                   <div className="action-main">
//                     <span className="issue-id">IssueID {action.id}</span>
//                     <span className="action-separator"> - </span>
//                     <span className="action-text">Assigned To </span>
//                     <span className="assignee-name">{action.assignedTo}</span>
//                   </div>
//                   <span className="action-time">{action.timeAgo}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Assignment Modal */}
//       <ETA
//         isOpen={isAssignModalOpen}
//         onClose={() => setIsAssignModalOpen(false)}
//         issueTitle={selectedIssue?.title}
//         onAssignComplete={handleAssignComplete}
//       />

//       {/* Report Description Popup */}
//       {isReportModalOpen && (
//         <ReportDescription
//           onClose={() => setIsReportModalOpen(false)}
//           reportData={selectedIssue}
//         />
//       )}
//     </div>
//   );
// };

// export default Unassigned;




// Unassigned.js
import React, { useState, useEffect } from 'react';
import ETA from './eta';
import ReportDescription from './reportdescriptionpopup';
import './Unassigned.css';

const API = "http://localhost:5000";

const Unassigned = () => {  
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [unassignedIssues, setUnassignedIssues] = useState([]);

  // Fetch pending issues from backend
  useEffect(() => {
    const loadPending = () => {
      fetch(`${API}/getPendingReports`)
        .then((res) => res.json())
        .then((data) => {
          const formatted = data.map((report) => ({
            id: report._id,
            title: report.category || "Unknown Issue",
            location: report.location?.address || "No address available",
            priority:
              report.priority === 1 ? "Low" :
              report.priority === 2 ? "Medium" : "High",
            timeAgo: new Date(report.createdAt).toLocaleString(),
            status: report.status,
            image: report.imageUrl,
            dateTime: new Date(report.createdAt).toLocaleString(),
            reportedBy: report.userMobile || "Anonymous",
            description: report.description || "No description provided."
          }));
          setUnassignedIssues(formatted);
        })
        .catch((err) => console.error("Error fetching pending reports:", err));
    };

    loadPending();

    // optional refresh hook if other pages change things
    const onCountsUpdated = () => loadPending();
    window.addEventListener('reports:counts-updated', onCountsUpdated);
    return () => window.removeEventListener('reports:counts-updated', onCountsUpdated);
  }, []);

  // Recent actions data (static)
  const recentActions = [
    { id: "#102", assignedTo: "Arvind Ravi", timeAgo: "10 mins ago" },
    { id: "#204", assignedTo: "Arun Prakash", timeAgo: "40 mins ago" },
    { id: "#517", assignedTo: "Aryan Sai Venkat", timeAgo: "1 hrs ago" },
    { id: "#303", assignedTo: "Sam", timeAgo: "2 hrs ago" }
  ];

  // Chart data placeholder (static)
  const issueSummaryData = [
    { priority: 'Low', count: 6, color: '#7DD3C0' },
    { priority: 'Medium', count: 8, color: '#45B7D1' },
    { priority: 'High', count: 2, color: '#2E5984' }
  ];

  const getPriorityBadgeClass = (priority) => {
    switch(priority.toLowerCase()) {
      case 'low': return 'badge-warning';
      case 'medium': return 'badge-orange';
      case 'high': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const handleAssign = (issue) => {
    setSelectedIssue(issue);
    setIsAssignModalOpen(true);
  };

  // ✅ After worker selection + ETA (we're not storing ETA now),
  //    mark status = in-progress in DB, update UI, and notify dashboard.
  const handleAssignComplete = async ({ workers /*, time*/ }) => {
    try {
      if (!selectedIssue) return;

      // 1) PATCH DB to in-progress (backend also sets statusColor)
      const res = await fetch(`${API}/reports/${selectedIssue.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "in-progress" }),
      });

      if (!res.ok) {
        const msg = await res.text();
        console.error("❌ Assign PATCH failed:", msg);
        alert("Failed to assign. Please try again.");
        return;
      }

      // 2) Optimistic UI: remove from Unassigned list immediately
      setUnassignedIssues(prev => prev.filter(item => item.id !== selectedIssue.id));

      // 3) Broadcast so Dashboard counters (and other pages) refresh
      window.dispatchEvent(new CustomEvent('reports:counts-updated'));

      // 4) Close modal
      setIsAssignModalOpen(false);

      // (Optional) toast/alert
      alert(`Assigned ${workers.length} worker(s) to "${selectedIssue.title}". Moved to In-Progress.`);
    } catch (err) {
      console.error("❌ Error assigning report:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleViewDescription = (issue) => {
    setSelectedIssue(issue);
    setIsReportModalOpen(true);
  };

  return (
    <div className="content-area">
      {/* Main Unassigned Issues Section */}
      <div className="unassigned-issues-section">
        <div className="section-header">
          <div className="d-flex align-items-center mb-3">
            <div className="unassigned-icon me-3">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" fill="#6C757D" fillOpacity="0.1"/>
                <path d="M12 18h16M12 22h16" stroke="#6C757D" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="8" cy="18" r="2" fill="#6C757D"/>
                <circle cx="8" cy="22" r="2" fill="#6C757D"/>
              </svg>
            </div>
            <div>
              <h2 className="section-title mb-0">Unassigned issues</h2>
              <p className="section-subtitle mb-0">assign workforce to the issues</p>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="issues-list">
          {unassignedIssues.length > 0 ? (
            unassignedIssues.map(issue => (
              <div key={issue.id} className="issue-card mb-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <div className="d-flex align-items-center">
                      <div className="issue-image me-3">
                        {issue.image ? (
                          <img src={issue.image} alt={issue.title} width="60" height="60" />
                        ) : (
                          <div className="image-placeholder">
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
                          <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)} me-3`}>
                            {issue.priority}
                          </span>
                          <button 
                            className="btn btn-assign me-2"
                            onClick={() => handleAssign(issue)}
                          >
                            Assign
                          </button>
                          <small className="text-muted">{issue.timeAgo}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="issue-actions">
                      <span className="status-badge pending mb-2">
                        Pending
                      </span>
                      <button 
                        className="btn btn-link more-details-btn p-0"
                        onClick={() => handleViewDescription(issue)}
                      >
                        View Description
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted">No pending/unassigned reports found.</p>
          )}
        </div>
      </div>

      {/* Issue Summary Sidebar */}
      <div className="issue-summary-sidebar">
        <div className="sidebar-header mb-4">
          <h4 className="sidebar-title">Issue Summary</h4>
        </div>

        {/* Chart Section */}
        <div className="chart-section mb-4">
          <div className="chart-container">
            <svg viewBox="0 0 220 120" className="priority-chart">
              {issueSummaryData.map((item, index) => (
                <g key={item.priority}>
                  <rect
                    x={50 + index * 50}
                    y={100 - (item.count * 8)}
                    width={30}
                    height={item.count * 8}
                    fill={item.color}
                    rx="4"
                  />
                  <text
                    x={65 + index * 50}
                    y={115}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#666"
                  >
                    {item.priority}
                  </text>
                </g>
              ))}
              <text x="35" y="20" fontSize="8" fill="#666">8</text>
              <text x="35" y="40" fontSize="8" fill="#666">6</text>
              <text x="35" y="60" fontSize="8" fill="#666">4</text>
              <text x="35" y="80" fontSize="8" fill="#666">2</text>
              <text x="35" y="100" fontSize="8" fill="#666">0</text>
            </svg>
          </div>
          
          <div className="chart-legend mt-3">
            {issueSummaryData.map(item => (
              <div key={item.priority} className="legend-item d-flex align-items-center mb-1">
                <div 
                  className="legend-color me-2"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="legend-text">{item.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Actions Section */}
        <div className="recent-actions-section">
          <h5 className="recent-actions-title">Recent Actions</h5>
          <div className="recent-actions-list">
            {recentActions.map((action, index) => (
              <div key={index} className="recent-action-item">
                <div className="action-info">
                  <div className="action-main">
                    <span className="issue-id">IssueID {action.id}</span>
                    <span className="action-separator"> - </span>
                    <span className="action-text">Assigned To </span>
                    <span className="assignee-name">{action.assignedTo}</span>
                  </div>
                  <span className="action-time">{action.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assignment Modal */}
      <ETA
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        issueTitle={selectedIssue?.title}
        onAssignComplete={handleAssignComplete}
      />

      {/* Report Description Popup */}
      {isReportModalOpen && (
        <ReportDescription
          onClose={() => setIsReportModalOpen(false)}
          reportData={selectedIssue}
        />
      )}
    </div>
  );
};

export default Unassigned;
