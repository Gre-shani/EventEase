import { useState } from 'react';
import { login } from '../services/authService';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const data = await login(formData);
      
      // Store user token and info
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('role', data.user.role); // ✅ Store role separately

      navigate('/events');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Login failed');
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
      maxWidth: '420px',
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
          <h2 style={styles.title}>Sign in to EventEase</h2>
          <p style={styles.subtitle}>Your event experience begins here</p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit}>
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

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
            onMouseLeave={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
          >
            Sign In
          </button>
        </form>

        <p style={styles.footerText}>
          Don’t have an account?{' '}
          <a href="/register" style={styles.link}>
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
