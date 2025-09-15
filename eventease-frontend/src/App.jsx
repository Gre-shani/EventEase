import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';
import AppNavbar from './components/Navbar';
import OrganizerDashboard from './pages/OrganizerDashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="min-vh-100 d-flex flex-column">
        <AppNavbar />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events" element={<h3>Events Page</h3>} />
          <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
