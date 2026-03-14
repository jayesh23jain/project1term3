import React from 'react';

const StudentTable = ({ students, selectedId, setSelectedId }) => {
    if (students.length === 0) {
        return (
            <div className="card table-card">
                <div className="empty-state">No students found matching these filters.</div>
            </div>
        );
    }

    return (
        <div className="card table-card">
            <table className="student-table">
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Present</th>
                        <th>Absent</th>
                        <th>Attendance %</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => {
                        const isLow = student.attendancePercentage < 75;
                        const isSelected = selectedId === student.id;

                        return (
                            <tr key={student.id} className={isSelected ? 'selected-row' : ''} onClick={() => setSelectedId(student.id)} >
                                <td className="text-muted">#{student.id.toString()}</td>
                                <td className="font-medium">{student.name}</td>
                                <td>
                                    <div className={`status-circle ${student.isPresentToday ? 'circle-green' : 'circle-gray'}`}></div>
                                </td>
                                <td>
                                    <div className={`status-circle ${!student.isPresentToday ? 'circle-red' : 'circle-gray'}`}></div>
                                </td>
                                <td className={isLow ? 'text-red font-medium' : 'text-green font-medium'}>
                                    {student.attendancePercentage}%
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default StudentTable;