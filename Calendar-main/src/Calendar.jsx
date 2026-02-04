import React, { useState, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  addMonths,
  subMonths,
  isSameMonth,
  isToday
} from "date-fns";
import "./index.css";

const Sidebar = () => (
  <div className="sidebar">
    <h1 className="logo">SurveySparrow</h1>
    <ul>
      <li>Dashboard</li>
      <li>Accounts</li>
      <li>Contacts</li>
      <li>Leads</li>
      <li className="active">Calendar</li>
      <li>Cases</li>
      <li>Activities</li>
      <li>Users</li>
    </ul>
  </div>
);

const TopBar = () => (
  <div className="topbar">
    <h2>Calendar</h2>
    <div className="right">
     
      <div className="buttons">
        <button>Weekly</button>
        <button className="active">Monthly</button>
        <button>Timeline</button>
        <button className="add-event">+ Add Event</button>
      </div>
    </div>
  </div>
);

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState([]);

  const colors = ["event-red", "event-orange", "event-green", "event-blue"];

  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  const renderHeader = () => (
    <div className="calendar-header">
      <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
        ❮
      </button>
      <h2>{format(currentMonth, "MMMM yyyy")}</h2>
      <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
        ❯
      </button>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="calendar-day">
          {format(addDays(startDate, i), "EEE")}
        </div>
      );
    }
    return <div className="calendar-days">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const fullDate = format(day, "yyyy-MM-dd");
        const dayEvents = events.filter((e) => e.date === fullDate);
        const cellClass = `calendar-cell ${isToday(day) ? "today" : ""} ${
          !isSameMonth(day, monthStart) ? "outside-month" : ""
        }`;

        days.push(
          <div key={day} className={cellClass}>
            <div className="date-number">{format(day, "d")}</div>
            {dayEvents.map((event, idx) => (
              <span
                key={idx}
                className={`event-badge ${colors[idx % colors.length]}`}
              >
                {event.time} - {event.title}
              </span>
            ))}
          </div>
        );

        day = addDays(day, 1);
      }

      rows.push(
        <div key={day} className="calendar-grid">
          {days}
        </div>
      );
      days = [];
    }

    return <div>{rows}</div>;
  };

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <div className="calendar-container">
          {renderHeader()}
          {renderDays()}
          {renderCells()}
        </div>
      </div>
    </div>
  );
};

export default Calendar;