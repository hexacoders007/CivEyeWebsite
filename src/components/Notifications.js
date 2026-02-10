// import React, { useState, useEffect } from 'react';
// import './Notifications.css';

// const Notifications = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [filterType, setFilterType] = useState('all');

//   // Fetch notifications from backend
//   useEffect(() => {
//     fetch('http://localhost:5000/getNotifications')
//       .then((res) => res.json())
//       .then((data) => {
//         const formatted = data.map((notif, index) => ({
//           id: notif._id || index,
//           type: notif.type || 'new_issue',
//           title: notif.title || 'Notification',
//           issueId: notif.issueId || '',
//           issueTitle: notif.issueTitle || '',
//           location: notif.location || '',
//           reportedBy: notif.reportedBy || 'Unknown',
//           rating: notif.rating || 0,
//           feedback: notif.feedback || '',
//           deadline: notif.deadline || '',
//           timestamp: new Date(notif.createdAt).toLocaleString(),
//           isRead: notif.isRead || false,
//         }));
//         setNotifications(formatted);
//       })
//       .catch((err) => {
//         console.error('Error fetching notifications:', err);
//         // Fallback to sample data for development
//         setNotifications(getSampleNotifications());
//       });
//   }, []);

//   // Sample data for development
//   const getSampleNotifications = () => [
//     {
//       id: 1,
//       type: 'new_issue',
//       title: 'New Issue Reported',
//       issueId: '#1045',
//       issueTitle: 'Illegal Dumping (Ward 7)',
//       reportedBy: 'Akash',
//       timestamp: '24 Sep 2025 @ 9:30 AM',
//       isRead: false,
//     },
//     {
//       id: 2,
//       type: 'pending_deadline',
//       title: 'Pending Deadline Approaching',
//       issueId: '#1032',
//       issueTitle: 'Garbage Overflow (Ward 3)',
//       reportedBy: 'Priya S',
//       deadline: '48 hrs',
//       timestamp: '24 Sep 2025 @ 8:45 AM',
//       isRead: false,
//     },
//     {
//       id: 3,
//       type: 'feedback',
//       title: 'Citizen Feedback Received',
//       issueId: '#1009',
//       issueTitle: 'Garbage Collection',
//       reportedBy: 'Sneha R',
//       rating: 5,
//       feedback: 'Resolved quickly, thanks!',
//       timestamp: '23 Sep 2025 @ 6:20 PM',
//       isRead: false,
//     },
//     {
//       id: 4,
//       type: 'new_issue',
//       title: 'New Issue Reported',
//       issueId: '#1044',
//       issueTitle: 'Street Light Not Working (Ward 5)',
//       reportedBy: 'Ramesh K',
//       timestamp: '23 Sep 2025 @ 4:15 PM',
//       isRead: true,
//     },
//     {
//       id: 5,
//       type: 'feedback',
//       title: 'Citizen Feedback Received',
//       issueId: '#1008',
//       issueTitle: 'Road Repair',
//       reportedBy: 'Kavya M',
//       rating: 4,
//       feedback: 'Good work, but took longer than expected.',
//       timestamp: '23 Sep 2025 @ 2:30 PM',
//       isRead: true,
//     },
//   ];

//   const getNotificationIcon = (type) => {
//     switch (type) {
//       case 'new_issue':
//         return (
//           <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//             <circle cx="10" cy="10" r="8" stroke="#4285F4" strokeWidth="2"/>
//             <path d="M10 6V10L13 13" stroke="#4285F4" strokeWidth="2" strokeLinecap="round"/>
//           </svg>
//         );
//       case 'pending_deadline':
//         return (
//           <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//             <circle cx="10" cy="10" r="8" stroke="#ffc107" strokeWidth="2"/>
//             <path d="M10 5V10L13 13" stroke="#ffc107" strokeWidth="2" strokeLinecap="round"/>
//           </svg>
//         );
//       case 'feedback':
//         return (
//           <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
//             <path d="M3 3h14a2 2 0 012 2v10a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2z" stroke="#28a745" strokeWidth="2"/>
//           </svg>
//         );
//       default:
//         return null;
//     }
//   };

//   const renderStars = (rating) =>
//     [...Array(5)].map((_, i) => (
//       <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
//         ★
//       </span>
//     ));

//   const handleMarkAsRead = (id) => {
//     setNotifications((prev) =>
//       prev.map((notif) =>
//         notif.id === id ? { ...notif, isRead: true } : notif
//       )
//     );
    
//     // Optional: Send update to backend
//     fetch(`http://localhost:5000/markNotificationRead/${id}`, {
//       method: 'PUT',
//     }).catch((err) => console.error('Error marking as read:', err));
//   };

//   const filteredNotifications = notifications.filter((notif) => {
//     const matchesFilter =
//       filterType === 'all' ||
//       (filterType === 'unread' && !notif.isRead) ||
//       notif.type === filterType;

//     return matchesFilter;
//   });

//   const unreadCount = notifications.filter((n) => !n.isRead).length;

//   return (
//     <div className="notifications-container">
//       {/* Header */}
//       <div className="notifications-header">
//         <div className="header-left">
//           <h2 className="page-title">Notifications</h2>
//           {unreadCount > 0 && (
//             <span className="unread-count">{unreadCount}</span>
//           )}
//         </div>
//         <div className="header-actions">
//           <button className="filter-btn">
//             <svg width="20" height="20" fill="#666" viewBox="0 0 20 20">
//               <path d="M3 4h14M3 10h10M3 16h6" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
//             </svg>
//             Filter
//           </button>
//         </div>
//       </div>

//       {/* Filter Tabs */}
//       <div className="filter-tabs">
//         <button
//           className={`filter-tab ${filterType === 'all' ? 'active' : ''}`}
//           onClick={() => setFilterType('all')}
//         >
//           All
//         </button>
//         <button
//           className={`filter-tab ${filterType === 'unread' ? 'active' : ''}`}
//           onClick={() => setFilterType('unread')}
//         >
//           Unread
//         </button>
//         <button
//           className={`filter-tab ${filterType === 'new_issue' ? 'active' : ''}`}
//           onClick={() => setFilterType('new_issue')}
//         >
//           New Issues
//         </button>
//         <button
//           className={`filter-tab ${filterType === 'pending_deadline' ? 'active' : ''}`}
//           onClick={() => setFilterType('pending_deadline')}
//         >
//           Deadlines
//         </button>
//         <button
//           className={`filter-tab ${filterType === 'feedback' ? 'active' : ''}`}
//           onClick={() => setFilterType('feedback')}
//         >
//           Feedback
//         </button>
//       </div>

//       {/* Notifications List */}
//       <div className="notifications-list">
//         {filteredNotifications.length > 0 ? (
//           filteredNotifications.map((notif) => (
//             <div
//               key={notif.id}
//               className={`notification-card ${!notif.isRead ? 'unread' : ''}`}
//             >
//               <div className="notification-icon">
//                 {getNotificationIcon(notif.type)}
//               </div>

//               <div className="notification-content">
//                 <div className="notification-header">
//                   <span className="notification-type">{notif.title}</span>
//                   <div className="header-right">
//                     <span className="notification-time">{notif.timestamp}</span>
//                     {!notif.isRead && (
//                       <button
//                         className="mark-read-btn"
//                         onClick={() => handleMarkAsRead(notif.id)}
//                       >
//                         Mark as read
//                       </button>
//                     )}
//                   </div>
//                 </div>

//                 <div className="notification-body">
//                   <div className="issue-info">
//                     <span className="issue-id">{notif.issueId}</span>
//                     <span className="issue-title-text">– {notif.issueTitle}</span>
//                     {notif.deadline && (
//                       <span className="deadline-text"> pending {notif.deadline}</span>
//                     )}
//                   </div>

//                   <div className="reporter-info">
//                     <div className="user-avatar-small-placeholder">
//                       {notif.reportedBy.charAt(0).toUpperCase()}
//                     </div>
//                     <span className="reporter-name">Reported By : {notif.reportedBy}</span>
//                   </div>

//                   {notif.rating > 0 && (
//                     <div className="feedback-rating">
//                       <span className="reporter-name">
//                         {notif.reportedBy} rated Issue {notif.issueId} ({notif.issueTitle}) →
//                       </span>
//                       <div className="rating">{renderStars(notif.rating)}</div>
//                     </div>
//                   )}

//                   {notif.feedback && (
//                     <div className="feedback-text">"{notif.feedback}"</div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="no-notifications">
//             <svg width="64" height="64" fill="#ccc" viewBox="0 0 24 24">
//               <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
//             </svg>
//             <p>No notifications found</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Notifications;





import React, { useState, useEffect } from 'react';
import './Notifications.css';

const WATER_SANITATION_KEYWORDS = [
  /water/i,
  /leak|leakage|burst|pipeline|pipe|valve|main/i,
  /sewage|sewer|stp|manhole|overflow/i,
  /pressure|supply disruption|interruption/i,
  /contaminat|chlorination|turbidity|taste|odor/i,
  /reservoir|tank|overhead|sumps?/i,
];

const isWaterSanitation = (title = '', issueTitle = '') => {
  const hay = `${title} ${issueTitle}`;
  return WATER_SANITATION_KEYWORDS.some(re => re.test(hay));
};

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filterType, setFilterType] = useState('all');

  // Fetch notifications from backend
  useEffect(() => {
    fetch('http://localhost:5000/getNotifications')
      .then((res) => res.json())
      .then((data) => {
        const formatted = data
          .map((notif, index) => ({
            id: notif._id || index,
            type: notif.type || 'new_issue',          // 'new_issue' | 'pending_deadline' | 'feedback'
            title: notif.title || 'Notification',
            issueId: notif.issueId || '',
            issueTitle: notif.issueTitle || '',
            location: notif.location || '',
            reportedBy: notif.reportedBy || 'Unknown',
            rating: notif.rating || 0,
            feedback: notif.feedback || '',
            deadline: notif.deadline || '',
            timestamp: new Date(notif.createdAt).toLocaleString(),
            isRead: notif.isRead || false,
          }))
          // ✅ keep only water/sanitation items
          .filter(n => isWaterSanitation(n.title, n.issueTitle));
        setNotifications(formatted.length ? formatted : getSampleNotifications());
      })
      .catch((err) => {
        console.error('Error fetching notifications:', err);
        // Fallback to sample data for development (water/sanitation only)
        setNotifications(getSampleNotifications());
      });
  }, []);

  // Water & Sanitation–focused sample data
  const getSampleNotifications = () => [
    {
      id: 1,
      type: 'new_issue',
      title: 'New Issue Reported',
      issueId: '#W1045',
      issueTitle: 'Water Supply Disruption – Zone 4 (Ward 12)',
      reportedBy: 'Akash',
      timestamp: '24 Sep 2025 @ 9:30 AM',
      isRead: false,
    },
    {
      id: 2,
      type: 'pending_deadline',
      title: 'Pending Deadline – Burst Pipeline',
      issueId: '#W1032',
      issueTitle: 'Burst Pipeline near Rajaji Salai',
      reportedBy: 'Priya S',
      deadline: '48 hrs',
      timestamp: '24 Sep 2025 @ 8:45 AM',
      isRead: false,
    },
    {
      id: 3,
      type: 'feedback',
      title: 'Citizen Feedback – Low Pressure Resolved',
      issueId: '#W1009',
      issueTitle: 'Low Water Pressure – Tambaram',
      reportedBy: 'Sneha R',
      rating: 5,
      feedback: 'Pressure restored within a day. Thanks!',
      timestamp: '23 Sep 2025 @ 6:20 PM',
      isRead: false,
    },
    {
      id: 4,
      type: 'new_issue',
      title: 'New Issue Reported',
      issueId: '#S1044',
      issueTitle: 'Sewage Overflow near School Road (Ward 5)',
      reportedBy: 'Ramesh K',
      timestamp: '23 Sep 2025 @ 4:15 PM',
      isRead: true,
    },
    {
      id: 5,
      type: 'feedback',
      title: 'Citizen Feedback – Contamination Complaint',
      issueId: '#W1008',
      issueTitle: 'Suspected Water Contamination – Chromepet',
      reportedBy: 'Kavya M',
      rating: 4,
      feedback: 'Taste issue fixed after chlorination.',
      timestamp: '23 Sep 2025 @ 2:30 PM',
      isRead: true,
    },
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_issue':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="#4285F4" strokeWidth="2"/>
            <path d="M10 6V10L13 13" stroke="#4285F4" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'pending_deadline':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="#ffc107" strokeWidth="2"/>
            <path d="M10 5V10L13 13" stroke="#ffc107" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        );
      case 'feedback':
        return (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 3h14a2 2 0 012 2v10a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2z" stroke="#28a745" strokeWidth="2"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const renderStars = (rating) =>
    [...Array(5)].map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>
        ★
      </span>
    ));

  const handleMarkAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );

    // Optional: Send update to backend
    fetch(`http://localhost:5000/markNotificationRead/${id}`, {
      method: 'PUT',
    }).catch((err) => console.error('Error marking as read:', err));
  };

  const filteredNotifications = notifications.filter((notif) => {
    const matchesFilter =
      filterType === 'all' ||
      (filterType === 'unread' && !notif.isRead) ||
      notif.type === filterType;
    return matchesFilter;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="notifications-container">
      {/* Header */}
      <div className="notifications-header">
        <div className="header-left">
          <h2 className="page-title">Notifications</h2>
          {unreadCount > 0 && (
            <span className="unread-count">{unreadCount}</span>
          )}
        </div>
        <div className="header-actions">
          <button className="filter-btn">
            <svg width="20" height="20" fill="#666" viewBox="0 0 20 20">
              <path d="M3 4h14M3 10h10M3 16h6" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Filter
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filterType === 'all' ? 'active' : ''}`}
          onClick={() => setFilterType('all')}
        >
          All
        </button>
        <button
          className={`filter-tab ${filterType === 'unread' ? 'active' : ''}`}
          onClick={() => setFilterType('unread')}
        >
          Unread
        </button>
        <button
          className={`filter-tab ${filterType === 'new_issue' ? 'active' : ''}`}
          onClick={() => setFilterType('new_issue')}
        >
          New Issues
        </button>
        <button
          className={`filter-tab ${filterType === 'pending_deadline' ? 'active' : ''}`}
          onClick={() => setFilterType('pending_deadline')}
        >
          Deadlines
        </button>
        <button
          className={`filter-tab ${filterType === 'feedback' ? 'active' : ''}`}
          onClick={() => setFilterType('feedback')}
        >
          Feedback
        </button>
      </div>

      {/* Notifications List */}
      <div className="notifications-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              className={`notification-card ${!notif.isRead ? 'unread' : ''}`}
            >
              <div className="notification-icon">
                {getNotificationIcon(notif.type)}
              </div>

              <div className="notification-content">
                <div className="notification-header">
                  <span className="notification-type">{notif.title}</span>
                  <div className="header-right">
                    <span className="notification-time">{notif.timestamp}</span>
                    {!notif.isRead && (
                      <button
                        className="mark-read-btn"
                        onClick={() => handleMarkAsRead(notif.id)}
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>

                <div className="notification-body">
                  <div className="issue-info">
                    <span className="issue-id">{notif.issueId}</span>
                    <span className="issue-title-text">– {notif.issueTitle}</span>
                    {notif.deadline && (
                      <span className="deadline-text"> pending {notif.deadline}</span>
                    )}
                  </div>

                  <div className="reporter-info">
                    <div className="user-avatar-small-placeholder">
                      {notif.reportedBy.charAt(0).toUpperCase()}
                    </div>
                    <span className="reporter-name">Reported By : {notif.reportedBy}</span>
                  </div>

                  {notif.rating > 0 && (
                    <div className="feedback-rating">
                      <span className="reporter-name">
                        {notif.reportedBy} rated Issue {notif.issueId} ({notif.issueTitle}) →
                      </span>
                      <div className="rating">{renderStars(notif.rating)}</div>
                    </div>
                  )}

                  {notif.feedback && (
                    <div className="feedback-text">"{notif.feedback}"</div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-notifications">
            <svg width="64" height="64" fill="#ccc" viewBox="0 0 24 24">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <p>No notifications found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
