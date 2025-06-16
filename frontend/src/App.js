// frontend/src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UserAuth from './pages/UserAuth';
import Admin from './pages/Admin';
import BookBed from './BookBed'; // ✅ This path is correct since BookBed.js is in src/
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<UserAuth />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/book-bed" element={<BookBed />} /> {/* ✅ BookBed route */}
      </Routes>
    </Router>
  );
}

export default App;
