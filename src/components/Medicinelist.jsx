import React from 'react';
import MedicineItem from './MedicineItem';

export default function MedicineList({ medicines, timeNow, today, onMarkTaken, onDelete }) {
  if (!medicines || medicines.length === 0) {
    return <p className="empty">No medicines added yet. Add one above.</p>;
  }

  return (
    <ul className="list">
      {medicines.map(m => {
        const isTakenToday = m.lastTaken === today;
        const isDue = timeNow >= m.time && !isTakenToday;
        return (
          <MedicineItem
            key={m.id}
            med={m}
            isTakenToday={isTakenToday}
            isDue={isDue}
            onMarkTaken={() => onMarkTaken(m.id)}
            onDelete={() => onDelete(m.id)}
          />
        );
      })}
    </ul>
  );
}
