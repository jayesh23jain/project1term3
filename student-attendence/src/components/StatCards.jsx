import React from 'react';

const StatCards = ({ totalStudents, presentToday, absentToday }) => {
    return (
        <>
            <div className="stat-card stat-yellow">
                <div className="stat-value">{totalStudents}</div>
                <div className="stat-label">Total Students</div>
            </div>

            <div className="stat-card stat-green">
                <div className="stat-value">{presentToday}</div>
                <div className="stat-label">Present Today</div>
            </div>

            <div className="stat-card stat-red">
                <div className="stat-value">{absentToday}</div>
                <div className="stat-label">Absent Today</div>
            </div>
        </>
    );
};

export default StatCards;