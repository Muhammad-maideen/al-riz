import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, CheckCircle2, UserPlus, LogIn, AlertCircle } from 'lucide-react';
import { useOrder } from '../context/useOrder';
import { getRegisteredCustomers, upsertRegisteredCustomer } from '../context/useAdmin';

const ProfilePage = () => {
  const { customerForm, setCustomerForm } = useOrder();
  const navigate = useNavigate();
  const [mode, setMode] = useState('register'); // 'register' | 'login'
  const [name, setName] = useState(customerForm.name || '');
  const [phone, setPhone] = useState(customerForm.phone || '');
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleRegister = (e) => {
    e.preventDefault();
    const updated = {
      ...customerForm,
      name: name.trim(),
      phone: phone.trim(),
    };
    setCustomerForm(updated);
    try {
      localStorage.setItem('alriz_registered_customer', JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    upsertRegisteredCustomer(updated);
    setFeedback({ type: 'success', message: 'Registered & saved successfully!' });
    setTimeout(() => setFeedback({ type: '', message: '' }), 2500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const trimmedPhone = phone.trim();
    const customers = getRegisteredCustomers();
    const found = customers.find((c) => (c.phone || '').trim() === trimmedPhone);
    if (!found) {
      setFeedback({
        type: 'error',
        message: 'No account found with this mobile number. Please register first.',
      });
      return;
    }
    const loggedIn = {
      ...customerForm,
      name: found.name || '',
      phone: found.phone || '',
      address: found.address || customerForm.address || '',
      location: found.location || customerForm.location || null,
    };
    setCustomerForm(loggedIn);
    try {
      localStorage.setItem('alriz_registered_customer', JSON.stringify(loggedIn));
    } catch {
      // ignore storage errors
    }
    setFeedback({ type: 'success', message: `Welcome back, ${found.name}!` });
    setTimeout(() => navigate('/'), 900);
  };

  return (
    <div style={{ position: 'relative', minHeight: '75vh' }}>
      <div className="watermark-bg"></div>

      <section
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0px 5% 36px',
          maxWidth: '520px',
          margin: '0px auto',
        }}
      >
        <div style={{ marginBottom: '20px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-salmond)',
              fontSize: 'clamp(28px, 5vw, 42px)',
              lineHeight: 1.08,
              letterSpacing: '0.02em',
              color: '#F4F4F4',
              fontWeight: 700,
              margin: '0 0 6px',
            }}
          >
            Customer <span style={{ color: 'var(--color-saffron-gold)' }}>{mode === 'login' ? 'Login' : 'Register'}</span>
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(242, 226, 196, 0.75)' }}>
            {mode === 'login'
              ? 'Sign in with your registered mobile number'
              : 'Register your name & mobile number with Al-Riz Biriyani'}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            marginBottom: '14px',
            padding: '4px',
            borderRadius: '14px',
            backgroundColor: 'rgba(4, 18, 10, 0.7)',
            border: '1px solid rgba(212, 175, 55, 0.2)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setFeedback({ type: '', message: '' });
            }}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: mode === 'register' ? 'var(--color-saffron-gold)' : 'transparent',
              color: mode === 'register' ? '#04120A' : '#F2E2C4',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setFeedback({ type: '', message: '' });
            }}
            style={{
              padding: '10px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: mode === 'login' ? 'var(--color-saffron-gold)' : 'transparent',
              color: mode === 'login' ? '#04120A' : '#F2E2C4',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Login
          </button>
        </div>

        <form
          onSubmit={mode === 'login' ? handleLogin : handleRegister}
          style={{
            backgroundColor: 'rgba(10, 46, 28, 0.86)',
            border: '1px solid rgba(212, 175, 55, 0.22)',
            borderRadius: '18px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {mode === 'register' && (
            <div style={{ position: 'relative' }}>
              <User
                size={15}
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-saffron-gold)',
                }}
              />
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '12px 14px 12px 40px',
                  borderRadius: '12px',
                  border: '1px solid rgba(242, 226, 196, 0.18)',
                  backgroundColor: 'rgba(4, 18, 10, 0.65)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                }}
              />
            </div>
          )}

          <div style={{ position: 'relative' }}>
            <Phone
              size={15}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-saffron-gold)',
              }}
            />
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile Number"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 14px 12px 40px',
                borderRadius: '12px',
                border: '1px solid rgba(242, 226, 196, 0.18)',
                backgroundColor: 'rgba(4, 18, 10, 0.65)',
                color: '#FFFFFF',
                fontSize: '14px',
              }}
            />
          </div>

          {feedback.message && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor:
                  feedback.type === 'error' ? 'rgba(220, 38, 38, 0.2)' : 'rgba(22, 163, 74, 0.2)',
                color: feedback.type === 'error' ? '#fca5a5' : '#86efac',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              {feedback.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              {feedback.message}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              padding: '13px 18px',
              fontSize: '14px',
              fontWeight: 700,
            }}
          >
            {mode === 'login' ? <LogIn size={16} /> : <UserPlus size={16} />}
            {mode === 'login' ? 'LOGIN' : 'REGISTER PROFILE'}
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProfilePage;
