import React, { useState } from 'react';
import { Users, Search, Trash2, Phone, MapPin, CheckCircle2, AlertTriangle } from 'lucide-react';
import { getRegisteredCustomers, deleteRegisteredCustomer } from '../../context/useAdmin';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState(() => getRegisteredCustomers());
  const [query, setQuery] = useState('');

  const filtered = customers.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (c.name || '').toLowerCase().includes(q) ||
      (c.phone || '').toLowerCase().includes(q) ||
      (c.address || '').toLowerCase().includes(q)
    );
  });

  const handleDelete = (id) => {
    setCustomers(deleteRegisteredCustomer(id));
  };

  return (
    <div>
      <div className="admin-section-header">
        <div>
          <h2 style={{ fontFamily: 'var(--font-salmond)', fontSize: '26px', color: '#FFFFFF', letterSpacing: '0.03em' }}>
            REGISTERED CUSTOMERS
          </h2>
          <p className="admin-section-subtitle">
            Customers who saved their profile &amp; delivery details ({customers.length} total)
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: '240px' }}>
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(242, 226, 196, 0.55)',
            }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, address..."
            className="admin-input"
            style={{ paddingLeft: '36px' }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <section className="admin-card" style={{ textAlign: 'center', padding: '40px 20px' }}>
          <Users size={32} color="#d4af37" style={{ marginBottom: '10px' }} />
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF', marginBottom: '4px' }}>
            No registered customers found
          </div>
          <div style={{ fontSize: '12.5px', color: 'rgba(242, 226, 196, 0.65)' }}>
            When customers save their profile on the storefront, their details will appear here automatically.
          </div>
        </section>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '14px',
          }}
        >
          {filtered.map((c) => {
            const initial = (c.name || '?').trim().charAt(0).toUpperCase();
            const withinLimit = c.location?.withinTownLimit !== false;
            return (
              <section
                key={c.id}
                className="admin-card"
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-saffron-gold)',
                        color: '#04120A',
                        fontWeight: 800,
                        fontSize: '15px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {initial}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '15px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {c.name || 'Unnamed Customer'}
                      </div>
                      <div style={{ fontSize: '11px', color: 'rgba(242, 226, 196, 0.6)' }}>
                        Updated {c.updatedAt ? new Date(c.updatedAt).toLocaleString() : 'Recently'}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(c.id)}
                    className="admin-btn admin-btn-danger"
                    style={{ padding: '6px 8px' }}
                    title="Remove customer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#F2E2C4' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} color="#d4af37" />
                    <span>{c.phone || '—'}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <MapPin size={14} color="#d4af37" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ lineHeight: 1.4 }}>{c.address || '—'}</span>
                  </div>
                </div>

                {c.location && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: withinLimit ? '#86efac' : '#fca5a5',
                    }}
                  >
                    {withinLimit ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}
                    {c.location.areaLabel || (withinLimit ? 'Within Town Limit' : 'Outside Limit')}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminCustomers;
