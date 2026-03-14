import React from 'react';

const Filters = ({ filterType, setFilterType, showLowAttendance, setShowLowAttendance }) => {
    return (
        <div className="card filters-card">
            <h3>Subject Attendance</h3>
            <div className="filter-controls">
                <div className="filter-group">
                    <label>Status Filter</label>
                    <div className="button-group">
                        {['All', 'Present', 'Absent'].map(type => (
                            <button key={type} className={`btn ${filterType === type ? 'btn-active' : ''}`} onClick={() => setFilterType(type)} >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="filter-group">
                    <label>Risk Filter</label>
                    <label className="toggle-label">
                        <input type="checkbox" checked={showLowAttendance} onChange={(e) => setShowLowAttendance(e.target.checked)} />
                        <span className="toggle-text">{"< 75%"} Attendance</span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Filters;