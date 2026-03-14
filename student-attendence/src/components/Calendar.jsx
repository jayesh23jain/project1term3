import React from 'react';

const Calendar = () => {
  return (
    <div className="card calendar-card">
      <div className="calendar-header">
        <strong>March 2026</strong>
      </div>
      <div className="calendar-grid">
        <div className="cal-day">M</div><div className="cal-day">T</div><div className="cal-day">W</div><div className="cal-day">T</div><div className="cal-day">F</div><div className="cal-day">S</div><div className="cal-day">S</div>
        <div className="cal-num text-muted">23</div><div className="cal-num text-muted">24</div><div className="cal-num text-muted">25</div><div className="cal-num text-muted">26</div><div className="cal-num text-muted">27</div><div className="cal-num text-muted">28</div><div className="cal-num text-muted">1</div>
        <div className="cal-num">2</div><div className="cal-num">3</div><div className="cal-num">4</div><div className="cal-num">5</div><div className="cal-num">6</div><div className="cal-num">7</div><div className="cal-num">8</div>
        <div className="cal-num">9</div><div className="cal-num">10</div><div className="cal-num">11</div><div className="cal-num">12</div><div className="cal-num active-day">13</div><div className="cal-num">14</div><div className="cal-num">15</div>
      </div>
    </div>
  );
};

export default Calendar;