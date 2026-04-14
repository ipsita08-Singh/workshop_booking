import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <span style={styles.brand}>FOSSEE Workshops</span>
        <button style={styles.logoutBtn}>Logout</button>
      </nav>
      <div style={styles.content}>
        <h2 style={styles.welcome}>Welcome!</h2>
        <p style={styles.subtitle}>
          Information related to your workshops will be shown here.
        </p>
        <div style={styles.grid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Propose Workshop</h3>
            <p style={styles.cardText}>Request a new workshop on your preferred date.</p>
            <button style={styles.cardBtn} onClick={() => navigate('/propose')}>
              Propose
            </button>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Workshop Status</h3>
            <p style={styles.cardText}>Check the status of your proposed workshops.</p>
            <button style={styles.cardBtn} onClick={() => navigate('/workshops')}>
              View Status
            </button>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Workshop Types</h3>
            <p style={styles.cardText}>Browse available workshop types and details.</p>
            <button style={styles.cardBtn} onClick={() => navigate('/workshop-types')}>
              Browse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f5f7fa', fontFamily: 'sans-serif' },
    navbar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '1rem 2rem', backgroundColor: '#1a1a2e', color: '#fff',
    },
    brand: { fontSize: '20px', fontWeight: '600' },
    logoutBtn: {
    padding: '8px 16px', backgroundColor: 'transparent',
    border: '1px solid #fff', color: '#fff', borderRadius: '8px', cursor: 'pointer',
    },
    content: { padding: '2rem', maxWidth: '900px', margin: '0 auto' },
    welcome: { fontSize: '26px', color: '#1a1a2e', marginBottom: '0.5rem' },
    subtitle: { color: '#666', marginBottom: '2rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' },
    card: {
    backgroundColor: '#fff', padding: '1.5rem', borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    },
    cardTitle: { fontSize: '18px', color: '#1a1a2e', marginBottom: '0.5rem' },
    cardText: { color: '#666', fontSize: '14px', marginBottom: '1rem' },
    cardBtn: {
    padding: '8px 16px', backgroundColor: '#1a73e8', color: '#fff',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px',
    },
};

export default Dashboard;