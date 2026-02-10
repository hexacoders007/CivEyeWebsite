// import React, { useState, useEffect } from 'react';
// import './InProgress.css';

// const API = "http://localhost:5000";

// const uiToDb = (s) => (s === 'Resolved' ? 'resolved' : (s || '').toLowerCase());

// const InProgress = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedIssue, setSelectedIssue] = useState(null);
//   const [newStatus, setNewStatus] = useState('Resolved');

//   const [inProgressIssues, setInProgressIssues] = useState([]);

//   // initial fetch
//   useEffect(() => {
//     fetch(`${API}/getInProgressReports`)
//       .then((res) => res.json())
//       .then((data) => {
//         const formatted = data.map((report) => ({
//           id: report._id,
//           title: report.category || "Unknown",
//           location: report.location?.address || "No address",
//           priority:
//             report.priority === 1 ? "Low" :
//             report.priority === 2 ? "Medium" : "High",
//           timeAgo: new Date(report.createdAt).toLocaleString(),
//           status: report.status,
//           image: report.imageUrl,
//         }));
//         setInProgressIssues(formatted);
//       })
//       .catch((err) => console.error("❌ Error fetching in-progress reports:", err));
//   }, []);

//   const getPriorityBadgeClass = (priority) => {
//     switch ((priority || '').toLowerCase()) {
//       case 'low': return 'badge-warning';
//       case 'medium': return 'badge-orange';
//       case 'high': return 'badge-danger';
//       default: return 'badge-secondary';
//     }
//   };

//   const filteredIssues = inProgressIssues.filter(issue =>
//     issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     issue.location.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleStatusUpdateClick = (issue) => setSelectedIssue(issue);
//   const handleStatusChange = (status) => setNewStatus(status);

//   // PATCH backend, update UI, and notify dashboard to refresh counts
//   const handleConfirmStatusUpdate = async () => {
//     if (!selectedIssue) return;

//     const desiredDbStatus = uiToDb(newStatus); // 'resolved'

//     try {
//       const res = await fetch(`${API}/reports/${selectedIssue.id}/status`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: desiredDbStatus }),
//       });

//       if (!res.ok) {
//         const msg = await res.text();
//         console.error("❌ PATCH failed:", msg);
//         return;
//       }

//       const updated = await res.json();

//       // remove from local list once resolved
//       setInProgressIssues(prev =>
//         desiredDbStatus === 'resolved'
//           ? prev.filter(item => item.id !== selectedIssue.id)
//           : prev.map(item => item.id === selectedIssue.id ? { ...item, status: updated.status } : item)
//       );

//       // refresh counts elsewhere
//       window.dispatchEvent(new CustomEvent('reports:counts-updated'));

//       setSelectedIssue(null);
//       setNewStatus('Resolved');

//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//     }
//   };

//   const handleUploadImage = () => {
//     console.log('Upload image clicked');
//   };

//   return (
//     <div className="inprogress-container">
//       {/* Content Area */}
//       <div className="content-area">
//         <div className="inprogress-issues-section">
//           <div className="section-header">
//             <div className="d-flex align-items-center mb-3">
//               <div className="inprogress-icon me-3">
//                 <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
//                   <circle cx="20" cy="20" r="18" fill="#FFC107" fillOpacity="0.1"/>
//                   <path d="M20,6A14,14 0 0,0 6,20A14,14 0 0,0 20,34A14,14 0 0,0 34,20A14,14 0 0,0 20,6M20,10A10,10 0 0,1 30,20A10,10 0 0,1 20,30A10,10 0 0,1 10,20A10,10 0 0,1 20,10M20,12A8,8 0 0,0 12,20A8,8 0 0,0 20,28A8,8 0 0,0 28,20A8,8 0 0,0 20,12Z" fill="#FFC107"/>
//                 </svg>
//               </div>
//               <div>
//                 <h2 className="section-title mb-0">In-progress</h2>
//                 <p className="section-subtitle mb-0">issues in progress</p>
//               </div>
//             </div>
//           </div>

//           {/* Issues List */}
//           <div className="issues-list">
//             {filteredIssues.length > 0 ? (
//               filteredIssues.map(issue => (
//                 <div key={issue.id} className="issue-card mb-3">
//                   <div className="row align-items-center">
//                     <div className="col-md-8">
//                       <div className="d-flex align-items-center">
//                         <div className="issue-image me-3">
//                           {issue.image ? (
//                             <img src={issue.image} alt={issue.title} width="60" height="60" />
//                           ) : (
//                             <div className="image-placeholder">
//                               <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
//                                 <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
//                               </svg>
//                             </div>
//                           )}
//                         </div>
//                         <div className="issue-details">
//                           <h5 className="issue-title mb-1">{issue.title}</h5>
//                           <p className="issue-location mb-2">{issue.location}</p>
//                           <div className="d-flex align-items-center">
//                             <span className={`badge priority-badge ${getPriorityBadgeClass(issue.priority)} me-3`}>
//                               {issue.priority}
//                             </span>
//                             <small className="text-muted">{issue.timeAgo}</small>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="col-md-4 text-end">
//                       <div className="issue-actions">
//                         <span className="status-badge inprogress mb-2">
//                           <span className="status-dot status-dot-yellow"></span>
//                           In-Progress
//                         </span>
//                         <button
//                           className="btn btn-link status-update-btn p-0"
//                           onClick={() => handleStatusUpdateClick(issue)}
//                         >
//                           Status update
//                           <svg width="16" height="16" className="ms-1" fill="#4285F4">
//                             <path d="M6 9L10 5L6 1" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//                           </svg>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-muted">No in-progress reports found.</p>
//             )}
//           </div>
//         </div>

//         {/* Update Status Sidebar */}
//         <div className="update-status-sidebar">
//           <div className="sidebar-header mb-4">
//             <div className="d-flex align-items-center mb-3">
//               <h4 className="mb-0 me-2">Update Status</h4>
//               <svg width="20" height="20" fill="#666">
//                 <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
//               </svg>
//             </div>

//             {/* Search Bar */}
//             <div className="search-container position-relative">
//               <input
//                 type="text"
//                 className="form-control search-input"
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <svg className="search-icon position-absolute" width="20" height="20" fill="#999">
//                 <path d="M9 2a7 7 0 107 7 7 7 0 00-7-7zM15 15l6 6"/>
//               </svg>
//             </div>
//           </div>

//           {/* Selected Issue Card */}
//           {selectedIssue ? (
//             <>
//               <div className="selected-issue-card mb-3">
//                 <div className="d-flex align-items-center">
//                   <div className="issue-image me-3">
//                     {selectedIssue.image ? (
//                       <img src={selectedIssue.image} alt={selectedIssue.title} width="40" height="40" />
//                     ) : (
//                       <div className="image-placeholder">
//                         <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
//                           <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
//                         </svg>
//                       </div>
//                     )}
//                   </div>
//                   <div className="issue-details">
//                     <h6 className="issue-title mb-1">{selectedIssue.title}</h6>
//                     <p className="issue-location mb-1">{selectedIssue.location}</p>
//                     <div className="d-flex align-items-center">
//                       <span className={`badge priority-badge-small ${getPriorityBadgeClass(selectedIssue.priority)} me-2`}>
//                         {selectedIssue.priority}
//                       </span>
//                       <small className="text-muted">{selectedIssue.timeAgo}</small>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Status Update Form */}
//               <div className="status-update-form">
//                 <div className="form-group mb-3">
//                   <label className="form-label mb-2">Status</label>
//                   <select
//                     className="form-select"
//                     value={newStatus}
//                     onChange={(e) => handleStatusChange(e.target.value)}
//                   >
//                     {/* Only Resolved */}
//                     <option value="Resolved">Resolved</option>
//                   </select>
//                 </div>

//                 <button className="btn btn-upload mb-3" onClick={handleUploadImage}>
//                   Upload Image
//                 </button>

//                 <button
//                   className="btn btn-primary btn-confirm w-100"
//                   onClick={handleConfirmStatusUpdate}
//                 >
//                   Confirm
//                 </button>
//               </div>
//             </>
//           ) : (
//             <div className="no-selection">
//               <p className="text-muted text-center">Select an issue to update its status</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InProgress;


import React, { useState, useEffect } from 'react';
import './InProgress.css';

const API = "http://localhost:5000";
const uiToDb = (s) => (s === 'Resolved' ? 'resolved' : (s || '').toLowerCase());

const InProgress = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [newStatus, setNewStatus] = useState('Resolved');
  const [inProgressIssues, setInProgressIssues] = useState([]);

  const loadInProgress = () => {
    fetch(`${API}/getInProgressReports`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((report) => ({
          id: report._id,
          title: report.category || "Unknown",
          location: report.location?.address || "No address",
          priority:
            report.priority === 1 ? "Low" :
            report.priority === 2 ? "Medium" : "High",
          timeAgo: new Date(report.createdAt).toLocaleString(),
          status: report.status,
          image: report.imageUrl,
        }));
        setInProgressIssues(formatted);
      })
      .catch((err) => console.error("❌ Error fetching in-progress reports:", err));
  };

  useEffect(() => {
    loadInProgress();
    // 🔁 refresh when any page updates a report (e.g., Unassigned → In-Progress)
    const onCountsUpdated = () => loadInProgress();
    window.addEventListener('reports:counts-updated', onCountsUpdated);
    return () => window.removeEventListener('reports:counts-updated', onCountsUpdated);
  }, []);

  const getPriorityBadgeClass = (priority) => {
    switch ((priority || '').toLowerCase()) {
      case 'low': return 'badge-warning';
      case 'medium': return 'badge-orange';
      case 'high': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const filteredIssues = inProgressIssues.filter(issue =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusUpdateClick = (issue) => setSelectedIssue(issue);
  const handleStatusChange = (status) => setNewStatus(status);

  const handleConfirmStatusUpdate = async () => {
    if (!selectedIssue) return;
    const desiredDbStatus = uiToDb(newStatus); // 'resolved'

    try {
      const res = await fetch(`${API}/reports/${selectedIssue.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: desiredDbStatus }),
      });

      if (!res.ok) {
        const msg = await res.text();
        console.error("❌ PATCH failed:", msg);
        return;
      }

      const updated = await res.json();

      setInProgressIssues(prev =>
        desiredDbStatus === 'resolved'
          ? prev.filter(item => item.id !== selectedIssue.id)
          : prev.map(item => item.id === selectedIssue.id ? { ...item, status: updated.status } : item)
      );

      window.dispatchEvent(new CustomEvent('reports:counts-updated'));
      setSelectedIssue(null);
      setNewStatus('Resolved');
    } catch (err) {
      console.error("❌ Error updating status:", err);
    }
  };

  const handleUploadImage = () => {
    console.log('Upload image clicked');
  };

  return (
    <div className="inprogress-container">
      <div className="content-area">
        <div className="inprogress-issues-section">
          <div className="section-header">
            <div className="d-flex align-items-center mb-3">
              <div className="inprogress-icon me-3">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#FFC107" fillOpacity="0.1"/>
                  <path d="M20,6A14,14 0 0,0 6,20A14,14 0 0,0 20,34A14,14 0 0,0 34,20A14,14 0 0,0 20,6M20,10A10,10 0 0,1 30,20A10,10 0 0,1 20,30A10,10 0 0,1 10,20A10,10 0 0,1 20,10M20,12A8,8 0 0,0 12,20A8,8 0 0,0 20,28A8,8 0 0,0 28,20A8,8 0 0,0 20,12Z" fill="#FFC107"/>
                </svg>
              </div>
              <div>
                <h2 className="section-title mb-0">In-progress</h2>
                <p className="section-subtitle mb-0">issues in progress</p>
              </div>
            </div>
          </div>

          <div className="issues-list">
            {filteredIssues.length > 0 ? (
              filteredIssues.map(issue => (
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
                            <small className="text-muted">{issue.timeAgo}</small>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 text-end">
                      <div className="issue-actions">
                        <span className="status-badge inprogress mb-2">
                          <span className="status-dot status-dot-yellow"></span>
                          In-Progress
                        </span>
                        <button
                          className="btn btn-link status-update-btn p-0"
                          onClick={() => handleStatusUpdateClick(issue)}
                        >
                          Status update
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
              <p className="text-muted">No in-progress reports found.</p>
            )}
          </div>
        </div>

        {/* Update Status Sidebar */}
        <div className="update-status-sidebar">
          <div className="sidebar-header mb-4">
            <div className="d-flex align-items-center mb-3">
              <h4 className="mb-0 me-2">Update Status</h4>
              <svg width="20" height="20" fill="#666">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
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
              <svg className="search-icon position-absolute" width="20" height="20" fill="#999">
                <path d="M9 2a7 7 0 107 7 7 7 0 00-7-7zM15 15l6 6"/>
              </svg>
            </div>
          </div>

          {selectedIssue ? (
            <>
              <div className="selected-issue-card mb-3">
                <div className="d-flex align-items-center">
                  <div className="issue-image me-3">
                    {selectedIssue.image ? (
                      <img src={selectedIssue.image} alt={selectedIssue.title} width="40" height="40" />
                    ) : (
                      <div className="image-placeholder">
                        <svg width="24" height="24" fill="#666" viewBox="0 0 24 24">
                          <path d="M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M19,19H5V5H19V19Z"/>
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="issue-details">
                    <h6 className="issue-title mb-1">{selectedIssue.title}</h6>
                    <p className="issue-location mb-1">{selectedIssue.location}</p>
                    <div className="d-flex align-items-center">
                      <span className={`badge priority-badge-small ${getPriorityBadgeClass(selectedIssue.priority)} me-2`}>
                        {selectedIssue.priority}
                      </span>
                      <small className="text-muted">{selectedIssue.timeAgo}</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="status-update-form">
                <div className="form-group mb-3">
                  <label className="form-label mb-2">Status</label>
                  <select
                    className="form-select"
                    value={newStatus}
                    onChange={(e) => handleStatusChange(e.target.value)}
                  >
                    {/* Only Resolved */}
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                <button className="btn btn-upload mb-3" onClick={handleUploadImage}>
                  Upload Image
                </button>

                <button
                  className="btn btn-primary btn-confirm w-100"
                  onClick={handleConfirmStatusUpdate}
                >
                  Confirm
                </button>
              </div>
            </>
          ) : (
            <div className="no-selection">
              <p className="text-muted text-center">Select an issue to update its status</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InProgress;

