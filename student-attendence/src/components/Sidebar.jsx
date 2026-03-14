import React from 'react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">Scaler School of Technology</div>
      <nav className="nav-menu">
        <div className="nav-item">Dashboard</div>
        <div className="nav-item">Admission</div>
        <div className="nav-item active">Students</div>
        <div className="nav-item">Academic</div>
        <div className="nav-item">Examinations</div>
      </nav>
    </aside>
  );
};

export default Sidebar;