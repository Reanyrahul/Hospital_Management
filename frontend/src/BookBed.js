import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function BookBed() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const hospitalId = params.get('hospitalId');
  const bedType = params.get('type'); // "icu" or "normal"

  const [hospital, setHospital] = useState(null);
  const [userData, setUserData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  useEffect(() => {
    if (hospitalId) {
      axios.get(`/api/hospitals/${hospitalId}`)
        .then(res => setHospital(res.data))
        .catch(() => alert('Hospital not found'));
    }
  }, [hospitalId]);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e) => {
  e.preventDefault();

  if (!userData.name || !userData.phone || !userData.email) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await axios.post(`/api/bookings`, {
      hospitalId,                    // ✅ send hospitalId explicitly
      userName: userData.name,
      userContact: userData.phone,
      bedType
    });

    alert("✅ Bed booked successfully!");
    navigate('/');
  } catch (error) {
    alert("❌ Failed to book bed.");
    console.error("Booking error:", error);
  }
};


  return (
    <div style={{ padding: '20px' }}>
      <h2>🛏 Book {bedType?.toUpperCase()} Bed</h2>
      {hospital && (
        <p>
          <strong>Hospital:</strong> {hospital.name} ({hospital.city})
        </p>
      )}

      <form onSubmit={handleBooking} style={{ maxWidth: '400px', marginTop: '20px' }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={userData.name}
          onChange={handleChange}
          required
          style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={userData.phone}
          onChange={handleChange}
          required
          style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={userData.email}
          onChange={handleChange}
          required
          style={{ marginBottom: '10px', width: '100%', padding: '8px' }}
        />

        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookBed;
