// eta.js
import React, { useState } from 'react';
import './eta.css';

const ETA = ({ isOpen, onClose, issueTitle, onAssignComplete }) => {
  const [selectedTime, setSelectedTime] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [assignedWorkers, setAssignedWorkers] = useState([]);
  const [showTimeSelection, setShowTimeSelection] = useState(false);

  const availableWorkers = [
    {
      id: 1,
      name: 'Sanjay',
      role: 'Cleaner',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 2,
      name: 'Santhosh',
      role: 'Plumber',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 3,
      name: 'Karthik',
      role: 'Valve Operator',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 4,
      name: 'Ramesh',
      role: 'Sanitation Vehicle driver',
      avatar: '/api/placeholder/40/40'
    },
    {
      id: 5,
      name: 'Vijay',
      role: 'Supervisor',
      avatar: '/api/placeholder/40/40'
    }
  ];

  const timeOptions = ['2 hours', '4 hours', '6 hours'];

  const filteredWorkers = availableWorkers.filter(worker =>
    worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    worker.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssignWorker = (worker) => {
    if (!assignedWorkers.find(w => w.id === worker.id)) {
      setAssignedWorkers([...assignedWorkers, worker]);
    }
  };

  const handleRemoveWorker = (workerId) => {
    setAssignedWorkers(assignedWorkers.filter(w => w.id !== workerId));
  };

  const handleNext = () => {
    if (assignedWorkers.length > 0) {
      setShowTimeSelection(true);
    } else {
      alert('Please assign at least one worker before proceeding.');
    }
  };

  const handleTimeConfirm = () => {
    if (selectedTime && assignedWorkers.length > 0) {
      onAssignComplete({ workers: assignedWorkers, time: selectedTime });
      onClose();
    }
  };

  const handleCloseTimeModal = () => {
    setShowTimeSelection(false);
  };

  if (!isOpen) return null;

  return (
    <div className="eta-container" onClick={onClose}>
      <div className="eta-overlay"></div>
      
      <div className="eta-modal" onClick={(e) => e.stopPropagation()}>
        <div className="eta-header">
          <h2 className="eta-title">{issueTitle || 'Plumbing work incomplete'}</h2>
          <button className="eta-close-btn" onClick={onClose}>
            <svg width="24" height="24" fill="#dc3545" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        {!showTimeSelection ? (
          <div>
            <div className="eta-content">
              {/* Available Workers Section */}
              <div className="workers-section">
                <h3 className="section-title available-title">Available Workers</h3>
                
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>

                <div className="workers-list">
                  {filteredWorkers.map(worker => (
                    <div key={worker.id} className="worker-item">
                      <div className="worker-info">
                        <div className="worker-avatar">
                          <svg width="40" height="40" fill="#666" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                          </svg>
                        </div>
                        <div className="worker-details">
                          <h4 className="worker-name">{worker.name}</h4>
                          <p className="worker-role">{worker.role}</p>
                        </div>
                      </div>
                      <button 
                        className="assign-btn"
                        onClick={() => handleAssignWorker(worker)}
                        disabled={assignedWorkers.find(w => w.id === worker.id)}
                      >
                        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="section-divider"></div>

              {/* Assigned Workers Section */}
              <div className="workers-section">
                <h3 className="section-title assigned-title">Assigned Workers to Issue</h3>
                
                <div className="assigned-workers-list">
                  {assignedWorkers.length > 0 ? (
                    assignedWorkers.map(worker => (
                      <div key={worker.id} className="assigned-worker-item">
                        <div className="worker-info">
                          <div className="worker-avatar">
                            <svg width="40" height="40" fill="#666" viewBox="0 0 24 24">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                          <div className="worker-details">
                            <h4 className="worker-name">{worker.name}</h4>
                            <p className="worker-role">{worker.role}</p>
                          </div>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => handleRemoveWorker(worker.id)}
                        >
                          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                          </svg>
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="no-workers">
                      <p>No workers assigned yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="eta-footer">
              <button className="next-btn" onClick={handleNext}>
                Next
              </button>
            </div>
          </div>
        ) : (
          <div className="time-modal-content">
            <h3 className="time-modal-title">Estimated Time for Resolution :</h3>
            
            <div className="time-select-container">
              <select 
                value={selectedTime} 
                onChange={(e) => setSelectedTime(e.target.value)}
                className="time-select"
              >
                <option value="">Select</option>
                {timeOptions.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
              <svg className="select-arrow" width="20" height="20" fill="#4285f4" viewBox="0 0 24 24">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </div>
            
            <div className="time-modal-buttons">
              <button 
                className="confirm-btn" 
                onClick={handleTimeConfirm}
                disabled={!selectedTime}
              >
                Confirm
              </button>
              <button 
                className="cancel-btn" 
                onClick={handleCloseTimeModal}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ETA;