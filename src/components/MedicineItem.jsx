import React from 'react';

export default function MedicineItem({ med, isTakenToday, isDue, onMarkTaken, onDelete }) {
  return (
    <li className={`item ${isDue ? 'due' : ''}`}>
      <div className="left">
        <div className="name">{med.name}</div>
        <div className="time">{med.time}</div>
      </div>

      <div className="middle">
        {isTakenToday ? (
          <span className="badge taken">Taken today</span>
        ) : isDue ? (
          <span className="badge dueBadge">Due now</span>
        ) : (
          <span className="badge waiting">Not taken</span>
        )}
      </div>

      <div className="right">
        {!isTakenToday && <button onClick={onMarkTaken}>Mark taken</button>}
        <button onClick={onDelete} className="danger">Delete</button>
      </div>
    </li>
  );
}
