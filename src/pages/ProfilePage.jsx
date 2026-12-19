import React, { useState } from 'react';
import { User, Phone, MapPin, CheckCircle2, Save } from 'lucide-react';
import { useOrder } from '../context/useOrder';
import { upsertRegisteredCustomer } from '../context/useAdmin';
import PollachiDeliveryMap from '../components/PollachiDeliveryMap';

const ProfilePage = () => {
  const { customerForm, setCustomerForm } = useOrder();
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem('alriz_registered_customer', JSON.stringify(customerForm));
    } catch {
      // ignore storage errors
    }
    upsertRegisteredCustomer(customerForm);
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
          maxWidth: '720px',
          margin: '0px auto',
        }}
      >
        <div style={{ marginBottom: '20px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-salmond)',
              fontSize: 'clamp(28px, 5vw, 44px)',
              lineHeight: 1.08,
              letterSpacing: '0.02em',
              color: '#F4F4F4',
              fontWeight: 700,
              margin: '0 0 6px',
            }}
          >
            Your <span style={{ color: 'var(--color-saffron-gold)' }}>Profile</span>
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'rgba(242, 226, 196, 0.75)' }}>
            Save your delivery details for faster Al-Riz Biriyani checkout
          </p>
        </div>

        <form
          onSubmit={handleSave}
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
              value={customerForm.name}
              onChange={(e) => setCustomerForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Full Name"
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
              value={customerForm.phone}
              onChange={(e) => setCustomerForm((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="WhatsApp Number"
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
            <MapPin
              size={15}
              style={{
                position: 'absolute',
                left: '14px',
                top: '14px',
                color: 'var(--color-saffron-gold)',
              }}
            />
            <textarea
              required
              rows={2}
              value={customerForm.address || ''}
              onChange={(e) => setCustomerForm((prev) => ({ ...prev, address: e.target.value }))}
              placeholder="Delivery Address (Pollachi Town)"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 14px 12px 40px',
                borderRadius: '12px',
                border: '1px solid rgba(242, 226, 196, 0.18)',
                backgroundColor: 'rgba(4, 18, 10, 0.65)',
                color: '#FFFFFF',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
          </div>

          <PollachiDeliveryMap
            customerForm={customerForm}
            setCustomerForm={setCustomerForm}
          />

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
              Profile saved successfully!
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
            <Save size={16} />
            SAVE PROFILE
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProfilePage;
