import React, { useState } from 'react';


export default function MedicineForm({ onAdd }) {
    const [name,setName] = useState('');
    const [time,setTime]=useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        if(!name.trim()) return alert('Please enter medicine name');
        if(!time) return alert('Please select a time');
        onAdd(name.trim(),time);
        setName('');
        setTime('');
    };
  return (
      <form onSubmit={handleSubmit}>
        <input
        type="text"
        placeholder="Medicine-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        /> &nbsp;&nbsp;
        <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit">Add Medicine</button>
        </form>
);
}


