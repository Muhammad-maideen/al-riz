import React, { useState } from 'react';
import { User, Phone, CheckCircle2, UserPlus } from 'lucide-react';
import { useOrder } from '../context/useOrder';
import { upsertRegisteredCustomer } from '../context/useAdmin';

const ProfilePage = () => {
  const { customerForm, setCustomerForm } = useOrder();
  const [name, setName] = useState(customerForm.name || '');
  const [phone, setPhone] = useState(customerForm.phone || '');
  const [savedNotice, setSavedNotice] = useState(false);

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
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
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
            Customer <span style={{ color: 'var(--color-saffron-gold)' }}>Register</span>
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(242, 226, 196, 0.75)' }}>
            Register your name &amp; mobile number with Al-Riz Biriyani
          </p>
        </div>

        <form
          onSubmit={handleRegister}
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

          {savedNotice && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '10px',
                backgroundColor: 'rgba(22, 163, 74, 0.2)',
                color: '#86efac',
                fontSize: '13px',
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={16} />
              Registered &amp; saved successfully!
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
            <UserPlus size={16} />
            REGISTER PROFILE
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProfilePage;
