import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Filters from './components/Filters';
import StudentTable from './components/StudentTable';
import Calendar from './components/Calendar';
import StatCards from './components/StatCards';

const App = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        
        const studentsWithAttendance = data.map((user) => ({
          id: user.id,
          name: user.name,
          attendancePercentage: Math.floor(Math.random() * 61) + 40, 
          isPresentToday: Math.random() > 0.2 
        }));

        studentsWithAttendance.sort((a, b) => b.attendancePercentage - a.attendancePercentage);
        setStudents(studentsWithAttendance);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  let displayedStudents = students;

  if (searchQuery.trim() !== '') {
    displayedStudents = displayedStudents.filter(student => 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toString().includes(searchQuery)
    );
  }

  if (filterType === 'Present') {
    displayedStudents = displayedStudents.filter(student => student.isPresentToday);
  } else if (filterType === 'Absent') {
    displayedStudents = displayedStudents.filter(student => !student.isPresentToday);
  }

  if (showLowAttendance) {
    displayedStudents = displayedStudents.filter(student => student.attendancePercentage < 75);
  }

  const totalStudents = students.length;
  const presentToday = students.filter(s => s.isPresentToday).length;
  const absentToday = totalStudents - presentToday;

  if (loading) {
    return <div className="loading-screen"><div className="spinner"></div>Loading Dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <div className="content-grid">
          <div className="left-panel">
            <Filters 
              filterType={filterType} 
              setFilterType={setFilterType} 
              showLowAttendance={showLowAttendance} 
              setShowLowAttendance={setShowLowAttendance} 
            />
            <StudentTable 
              students={displayedStudents} 
              selectedId={selectedId} 
              setSelectedId={setSelectedId} 
            />
          </div>

          <div className="right-panel">
            <Calendar />
            <StatCards 
              totalStudents={totalStudents} 
              presentToday={presentToday} 
              absentToday={absentToday} 
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;