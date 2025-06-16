import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [hospitals, setHospitals] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [city, setCity] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/hospitals').then(res => {
      setHospitals(res.data);
      setFiltered(res.data);
    });
  }, []);

  const handleFilter = (e) => {
    const value = e.target.value;
    setCity(value);
    if (value === '') {
      setFiltered(hospitals);
    } else {
      setFiltered(
        hospitals.filter(h => h.city.toLowerCase().includes(value.toLowerCase()))
      );
    }
  };

  // ✅ Redirect user to BookBed page
  const bookBed = (id, type) => {
    navigate(`/book-bed?hospitalId=${id}&type=${type}`);
  };

  return (
    <div className="container">
      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '15px' }}>
        <button
          className="admin-button"
          onClick={() => navigate('/admin')}
        >
          🛠 Admin Panel
        </button>

        <button
          className="user-button"
          onClick={() => navigate('/auth')}
          style={{
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          👤 User Login
        </button>
      </div>

      <h1 className="title">🏥 Hospital Bed Availability</h1>

      <input
        type="text"
        placeholder="Search by city"
        value={city}
        onChange={handleFilter}
        className="search-input"
      />

      <div className="hospital-list">
        {filtered.map(hospital => (
          <div key={hospital._id} className="hospital-card">
            <h2>{hospital.name} ({hospital.city})</h2>
            <p>ICU Beds: {hospital.icuBeds}</p>
            <p>Normal Beds: {hospital.normalBeds}</p>
            <div className="button-group">
              <button onClick={() => bookBed(hospital._id, 'icu')} className="book-button icu">
                Book ICU Bed
              </button>
              <button onClick={() => bookBed(hospital._id, 'normal')} className="book-button normal">
                Book Normal Bed
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
