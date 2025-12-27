import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const user = localStorage.getItem('expiry_user') || 'user-demo';

    try {
      const res = await axios.get('/api/GetExpiries', { params: { user } });
      setItems(res.data || []);
    } catch (err) {
      console.error('Load error:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function removeItem(item) {
    if (!window.confirm('Delete this record?')) return;
    await axios.post('/api/DeleteExpiry', {
      partitionKey: item.partitionKey,
      rowKey: item.rowKey
    });
    load();
  }

  async function renewItem(item) {
    await axios.post('/api/RenewExpiry', {
      partitionKey: item.partitionKey,
      rowKey: item.rowKey
    });
    load();
  }

  async function confirmItem(item) {
    if (!window.confirm('Mark this expiry as confirmed?')) return;
    await axios.post('/api/UpdateExpiry', {
      partitionKey: item.partitionKey,
      rowKey: item.rowKey,
      updates: { status: 'CONFIRMED' }
    });
    load();
  }

  const needs = items.filter(i => i.status === 'NEEDS_CONFIRMATION').length;
  const confirmed = items.filter(i => i.status === 'CONFIRMED').length;
  const renewed = items.filter(i => i.status === 'RENEWED').length;

  if (loading) {
    return (
      <div className="page">
        <div className="card">Loading...</div>
      </div>
    );
  }

  return (
    <div className="page dashboard-page">
      {/* Header */}
      <div className="card hero">
        <div>
          <h2>Your Expiries</h2>
          <p className="muted">Manage renewals and confirm detected expiry dates.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="muted">Total</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{items.length}</div>
        </div>
      </div>

      {/* Stats */}
      <div
        className="stats"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          marginTop: 16
        }}
      >
        <div className="card">
          <div className="muted">Needs Confirmation</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{needs}</div>
        </div>
        <div className="card">
          <div className="muted">Confirmed</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{confirmed}</div>
        </div>
        <div className="card">
          <div className="muted">Renewed</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{renewed}</div>
        </div>
      </div>

      {/* List */}
      <div className="dashboard-list" style={{ marginTop: 20 }}>
        {items.length === 0 && <div className="card">No records yet.</div>}

        {items.map(item => (
          <div className="expiry-card card" key={item.rowKey}>
            <div className="expiry-left">
              <div className="expiry-thumb">📄</div>
              <div className="expiry-meta">
                <h4>{item.title || 'Untitled Document'}</h4>
                <p title={item.blobUrl}>{item.blobUrl}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ textAlign: 'right' }}>
                <div className="muted" style={{ fontSize: 12 }}>
                  Expiry
                </div>
                <div style={{ fontWeight: 700 }}>{item.expiryDate}</div>
              </div>

              <span
                className={`badge ${
                  item.status === 'NEEDS_CONFIRMATION'
                    ? 'needs'
                    : item.status === 'CONFIRMED'
                    ? 'confirmed'
                    : 'renewed'
                }`}
              >
                {item.status}
              </span>

              <div className="actions">
                <button onClick={() => confirmItem(item)}>Confirm</button>
                <button onClick={() => renewItem(item)}>Renew</button>
                <button onClick={() => removeItem(item)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
