import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Admin.css';
function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const [hospitals, setHospitals] = useState([]);
  const [form, setForm] = useState({
    name: '',
    city: '',
    icuBeds: 0,
    normalBeds: 0
  });

  const [bookings, setBookings] = useState([]);
  const [showBookings, setShowBookings] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      axios.get('/api/hospitals').then(res => setHospitals(res.data));
    }
  }, [isLoggedIn]);

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/admin/login', loginForm);
      if (res.data.success) {
        setIsLoggedIn(true);
        setError('');
      } else {
        setError('Invalid credentials');
      }
    } catch (err) {
      setError('Login failed');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await axios.post('/api/hospitals', form);
    const res = await axios.get('/api/hospitals');
    setHospitals(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/hospitals/${id}`);
    setHospitals(hospitals.filter(h => h._id !== id));
  };

  const handleViewBookings = async () => {
    try {
      const res = await axios.get('/api/bookings');
      setBookings(res.data);
      setShowBookings(true);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>🔐 Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input name="username" placeholder="Username" onChange={handleLoginChange} required />
          <input name="password" type="password" placeholder="Password" onChange={handleLoginChange} required />
          <button type="submit">Login</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    );
  }

  return (
   <div className="admin-container">
  <h2>🛠 Admin Panel</h2>
  <form onSubmit={handleAdd} style={{ marginBottom: '20px' }}>
    <input name="name" placeholder="Hospital Name" onChange={handleChange} required />
    <input name="city" placeholder="City" onChange={handleChange} required />
    <input name="icuBeds" type="number" placeholder="ICU Beds" onChange={handleChange} required />
    <input name="normalBeds" type="number" placeholder="Normal Beds" onChange={handleChange} required />
    <button type="submit">Add Hospital</button>
  </form>

  <h3>Existing Hospitals</h3>
  {hospitals.map(h => (
    <div key={h._id} className="hospital-entry">
      <span>{h.name} ({h.city})</span>
      <button onClick={() => handleDelete(h._id)} className="delete-button">Delete</button>
    </div>
  ))}

  <hr />
  <button onClick={handleViewBookings} className="view-bookings-button">📋 View Bookings</button>

  {showBookings && (
    <div className="booking-list">
      <h3>All Bookings</h3>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <ul>
          {bookings.map((b, i) => (
            <li key={i}>
              <strong>{b.userName}</strong> booked a <strong>{b.bedType}</strong> bed at <strong>{b.hospital?.name}</strong> on <em>{new Date(b.bookingDate).toLocaleString()}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  )}
</div>
  );
}

export default Admin;
