import React from "react";

function Dashboard2() {
  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4 rounded">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">Dashboard</span>
          <div className="d-flex align-items-center">
            <button className="btn btn-light position-relative me-3">
              🔔
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                5
              </span>
            </button>
            <div
              className="rounded-circle bg-light d-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              <span className="fw-bold">A</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Stats Section */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-primary text-center">
            <div className="card-body">
              <h6 className="text-muted">Resolved Issues</h6>
              <h3 className="fw-bold text-success">120</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-warning text-center">
            <div className="card-body">
              <h6 className="text-muted">Pending Issues</h6>
              <h3 className="fw-bold text-warning">30</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-danger text-center">
            <div className="card-body">
              <h6 className="text-muted">Escalated Issues</h6>
              <h3 className="fw-bold text-danger">5</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="row g-4">
        {/* Recent Issues */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-light fw-bold">Recent Issues</div>
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-2">
                <div>
                  <p className="mb-1 fw-bold">Streetlight Not Working</p>
                  <small className="text-muted">Reported: 2h ago</small>
                </div>
                <span className="badge bg-warning text-dark">Medium</span>
              </div>

              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <p className="mb-1 fw-bold">Garbage Collection Delay</p>
                  <small className="text-muted">Reported: 5h ago</small>
                </div>
                <span className="badge bg-danger">High</span>
              </div>
            </div>
          </div>
        </div>

        {/* Citizen Feedback */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-light fw-bold">Citizen Feedback</div>
            <div className="card-body">
              <div className="border-bottom pb-2 mb-2">
                <p className="mb-1">Great response time on road repairs!</p>
                <small className="text-muted">- Priya</small>
              </div>
              <div>
                <p className="mb-1">Garbage collection has improved.</p>
                <small className="text-muted">- Arjun</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard2;
