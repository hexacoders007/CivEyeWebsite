// assignpopup.js
import React, { useState } from 'react';

const WorkerAssignmentModal = ({ isOpen, onClose, issueTitle, onAssignComplete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [availableWorkers, setAvailableWorkers] = useState([
    {
      id: 1,
      name: 'Sanjay',
      role: 'Cleaner'
    },
    {
      id: 2,
      name: 'Santhosh',
      role: 'Plumber'
    },
    {
      id: 3,
      name: 'Karthik',
      role: 'Valve Operator'
    },
    {
      id: 4,
      name: 'Ramesh',
      role: 'Vehicle driver'
    },
    {
      id: 5,
      name: 'Vijay',
      role: 'Supervisor'
    }
  ]);

  const [assignedWorkers, setAssignedWorkers] = useState([]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAssignWorker = (workerId) => {
    const workerToAssign = availableWorkers.find(w => w.id === workerId);
    if (workerToAssign) {
      setAssignedWorkers([...assignedWorkers, workerToAssign]);
      setAvailableWorkers(availableWorkers.filter(w => w.id !== workerId));
      console.log(`Worker ${workerToAssign.name} assigned to issue`);
    }
  };

  const handleRemoveWorker = (workerId) => {
    const workerToRemove = assignedWorkers.find(w => w.id === workerId);
    if (workerToRemove) {
      setAvailableWorkers([...availableWorkers, workerToRemove]);
      setAssignedWorkers(assignedWorkers.filter(w => w.id !== workerId));
      console.log(`Worker ${workerToRemove.name} removed from assignment`);
    }
  };

  const handleNext = () => {
    onAssignComplete(assignedWorkers);
    onClose();
  };

  const filteredWorkers = availableWorkers.filter(worker => 
    worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    worker.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }} onClick={onClose}>
      {/* Modal Content */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        width: '90%',
        maxWidth: '1200px',
        height: '85vh',
        position: 'relative',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{
          padding: '24px 32px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '600',
            color: '#333',
            margin: 0
          }}>
            {issueTitle}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#ff5252',
              color: 'white',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold'
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{
          padding: '32px',
          flex: 1,
          overflow: 'auto'
        }}>
          <div style={{ display: 'flex', height: '100%' }}>
            {/* Available Workers Section */}
            <div style={{ flex: 1, paddingRight: '24px' }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#4285f4',
                marginBottom: '24px',
                textAlign: 'center'
              }}>
                Available Workers
              </h3>

              {/* Search Bar */}
              <div style={{ 
                position: 'relative',
                marginBottom: '24px'
              }}>
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={handleSearch}
                  style={{
                    width: '100%',
                    padding: '12px 20px 12px 20px',
                    borderRadius: '25px',
                    border: '2px solid #e0e0e0',
                    fontSize: '16px',
                    outline: 'none',
                    backgroundColor: '#f8f9fa',
                    transition: 'all 0.2s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#4285f4';
                    e.target.style.backgroundColor = 'white';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e0e0e0';
                    e.target.style.backgroundColor = '#f8f9fa';
                  }}
                />
                <div style={{
                  position: 'absolute',
                  right: '20px',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                </div>
              </div>

              {/* Available Workers List */}
              <div style={{
                maxHeight: 'calc(85vh - 280px)',
                overflowY: 'auto',
                padding: '0 8px'
              }}>
                {filteredWorkers.map((worker) => (
                  <div key={worker.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px 20px',
                    marginBottom: '12px',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    border: '1px solid #e0e0e0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      backgroundColor: '#4285f4',
                      marginRight: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg viewBox="0 0 24 24" fill="white" width="30" height="30">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <div style={{ flex: 1 }}>
                      <h6 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#333',
                        margin: '0 0 4px 0'
                      }}>
                        {worker.name}
                      </h6>
                      <p style={{
                        fontSize: '14px',
                        color: '#666',
                        margin: 0
                      }}>
                        {worker.role}
                      </p>
                    </div>
                    <button
                      onClick={() => handleAssignWorker(worker.id)}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#4285f4',
                        color: 'white',
                        border: 'none',
                        fontSize: '20px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = '#3367d6';
                        e.target.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = '#4285f4';
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      +
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Vertical Divider */}
            <div style={{
              width: '1px',
              backgroundColor: '#e0e0e0',
              margin: '0 24px'
            }}></div>

            {/* Assigned Workers Section */}
            <div style={{ flex: 1, paddingLeft: '24px' }}>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#4285f4',
                marginBottom: '24px',
                textAlign: 'center'
              }}>
                Assigned Workers to Issue
              </h3>

              {/* Assigned Workers List */}
              <div style={{
                maxHeight: 'calc(85vh - 280px)',
                overflowY: 'auto',
                padding: '0 8px'
              }}>
                {assignedWorkers.length === 0 ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    color: '#888',
                    fontSize: '16px'
                  }}>
                    No workers assigned yet
                  </div>
                ) : (
                  assignedWorkers.map((worker) => (
                    <div key={worker.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '16px 20px',
                      marginBottom: '12px',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      border: '1px solid #e0e0e0',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      transition: 'all 0.2s ease'
                    }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        backgroundColor: '#4285f4',
                        marginRight: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <svg viewBox="0 0 24 24" fill="white" width="30" height="30">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                      </div>
                      <div style={{ flex: 1 }}>
                        <h6 style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#333',
                          margin: '0 0 4px 0'
                        }}>
                          {worker.name}
                        </h6>
                        <p style={{
                          fontSize: '14px',
                          color: '#666',
                          margin: 0
                        }}>
                          {worker.role}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveWorker(worker.id)}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: '#ff5252',
                          color: 'white',
                          border: 'none',
                          fontSize: '16px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold'
                        }}
                      >
                        −
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '24px 32px',
          borderTop: '1px solid #f0f0f0',
          backgroundColor: '#fafafa',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={handleNext}
            style={{
              backgroundColor: '#4285f4',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              padding: '12px 40px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#3367d6';
              e.target.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#4285f4';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkerAssignmentModal;