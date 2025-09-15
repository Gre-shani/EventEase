// src/components/Navbar.jsx
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

function AppNavbar() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <Navbar bg="light" expand="lg" className="mb-4 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">🎉 EventEase</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {token && role === 'organizer' && (
              <>
                <Nav.Link as={Link} to="/events">My Events</Nav.Link>
                <Nav.Link as={Link} to="/create-event">Create Event</Nav.Link>
              </>
            )}

            {token && role === 'attendee' && (
              <>
                <Nav.Link as={Link} to="/events">Browse Events</Nav.Link>
                <Nav.Link as={Link} to="/my-registrations">My Events</Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="ms-auto">
            {!token ? (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            ) : (
              <Button variant="outline-danger" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
