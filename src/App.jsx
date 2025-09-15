
import React, { useState, useEffect } from 'react';
import MedicineForm from './components/MedicineForm';
import MedicineList from './components/Medicinelist';
import MedicineItem from './components/MedicineItem';
import './index.css';

export default function App() {
  const [medicines, setMedicines] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medicines') || '[]');
    } catch {
      return [];
    }
  });

  const [now, setNow] = useState(new Date());

  // keep localStorage in sync
  useEffect(() => {
    localStorage.setItem('medicines', JSON.stringify(medicines));
  }, [medicines]);

  // update current time every 15 seconds (for due checks)
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const addMedicine = (name, time) => {
    const newMed = {
      id: Date.now(),
      name,
      time, // "HH:MM"
      lastTaken: null, // date string "YYYY-MM-DD" when user marks taken
      notifiedForDate: null // prevents duplicate notifications same day
    };
    setMedicines(prev => [newMed, ...prev]);
  };

  const markTaken = (id) => {
    const today = new Date().toISOString().slice(0, 10);
    setMedicines(prev => prev.map(m => (m.id === id ? { ...m, lastTaken: today } : m)));
  };

  const deleteMedicine = (id) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  // Notifications: when a med becomes due and not taken today, notify once per day
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const pad = n => String(n).padStart(2, '0');
    const timeNow = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    medicines.forEach(m => {
      const isTakenToday = m.lastTaken === today;
      const isDue = !isTakenToday && timeNow >= m.time;
      if (isDue && m.notifiedForDate !== today) {
        // try to show browser notification (permission flow)
        if ('Notification' in window) {
          if (Notification.permission === 'granted') {
            new Notification(`Time to take: ${m.name}`, { body: `Scheduled at ${m.time}` });
          } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
              if (permission === 'granted') {
                new Notification(`Time to take: ${m.name}`, { body: `Scheduled at ${m.time}` });
              }
            });
          }
        }
        // mark notified for today to avoid repeats
        setMedicines(prev => prev.map(x => (x.id === m.id ? { ...x, notifiedForDate: today } : x)));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  const pad = n => String(n).padStart(2, '0');
  const timeNow = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="container">
      <h1>Medicine Reminder</h1>
      <p className="small">Current time: <strong>{timeNow}</strong></p>

      <MedicineForm onAdd={addMedicine} />

      <MedicineList
        medicines={medicines}
        timeNow={timeNow}
        today={today}
        onMarkTaken={markTaken}
        onDelete={deleteMedicine}
      />

      <footer className="hint">
        Tip: Use browser tab on localhost; allow notifications if prompted.
      </footer>
    </div>
    
 
);
}
