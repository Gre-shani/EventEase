import { useState } from 'react';
import { register } from '../services/authService';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'attendee',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await register(formData);
      navigate('/login');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const styles = {
    container: {
      backgroundColor: '#F0F9FF',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
    },
    card: {
      backgroundColor: '#fff',
      border: '1px solid #E5E7EB',
      borderRadius: '12px',
      padding: '40px',
      maxWidth: '500px',
      width: '100%',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    },
    header: {
      marginBottom: '30px',
      textAlign: 'center',
    },
    title: {
      fontSize: '24px',
      fontWeight: 600,
      color: '#1F2937',
      marginBottom: '6px',
    },
    subtitle: {
      fontSize: '14px',
      color: '#6B7280',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      color: '#374151',
      marginBottom: '6px',
      fontWeight: 500,
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      borderRadius: '8px',
      border: '1px solid #E5E7EB',
      fontSize: '15px',
      marginBottom: '20px',
      outline: 'none',
      color: '#374151',
      backgroundColor: '#ffffff',
    },
    inputFocus: {
      borderColor: '#38BDF8',
      boxShadow: '0 0 0 2px rgba(56, 189, 248, 0.3)',
    },
    select: {
      width: '100%',
      padding: '10px 12px',
      borderRadius: '8px',
      border: '1px solid #E5E7EB',
      fontSize: '15px',
      marginBottom: '20px',
      backgroundColor: 'white',
      color: '#374151',
    },
    button: {
      backgroundColor: '#38BDF8',
      color: 'white',
      border: 'none',
      width: '100%',
      padding: '12px',
      fontSize: '16px',
      fontWeight: 600,
      borderRadius: '8px',
      cursor: 'pointer',
    },
    buttonHover: {
      backgroundColor: '#0ea5e9',
    },
    errorBox: {
      backgroundColor: '#FEF2F2',
      color: '#B91C1C',
      padding: '10px 15px',
      borderRadius: '6px',
      marginBottom: '20px',
      fontSize: '14px',
    },
    footerText: {
      fontSize: '14px',
      color: '#6B7280',
      textAlign: 'center',
      marginTop: '20px',
    },
    link: {
      color: '#0ea5e9',
      fontWeight: 500,
      textDecoration: 'none',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Create Your Account</h2>
          <p style={styles.subtitle}>Get started with EventEase</p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>First Name</label>
          <input
            type="text"
            name="firstName"
            required
            style={styles.input}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
            onBlur={(e) => {
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = 'none';
            }}
          />

          <label style={styles.label}>Last Name</label>
          <input
            type="text"
            name="lastName"
            required
            style={styles.input}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
            onBlur={(e) => {
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = 'none';
            }}
          />

          <label style={styles.label}>Email</label>
          <input
            type="email"
            name="email"
            required
            style={styles.input}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
            onBlur={(e) => {
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = 'none';
            }}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            required
            style={styles.input}
            onChange={handleChange}
            onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
            onBlur={(e) => {
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = 'none';
            }}
          />

          <label style={styles.label}>Role</label>
          <select
            name="role"
            style={styles.select}
            onChange={handleChange}
            value={formData.role}
          >
            <option value="attendee">Attendee</option>
            <option value="organizer">Organizer</option>
          </select>

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
            onMouseLeave={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
          >
            Register
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{' '}
          <a href="/login" style={styles.link}>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;
