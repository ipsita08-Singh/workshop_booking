import React from 'react';

const workshops = [
  { id: 1, title: 'Python', date: '2024-05-10', status: 'Accepted' },
  { id: 2, title: 'Scilab', date: '2024-06-15', status: 'Pending' },
  { id: 3, title: 'Linux', date: '2024-07-20', status: 'Rejected' },
];

const statusColor = {
  Accepted: '#1D9E75',
  Pending: '#EF9F27',
  Rejected: '#E24B4A',
};

function WorkshopList() {
  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <span style={styles.brand}>FOSSEE Workshops</span>
        <button style={styles.logoutBtn}>Logout</button>
      </nav>
      <div style={styles.content}>
        <h2 style={styles.heading}>My Workshops</h2>
        {workshops.map((w) => (
          <div key={w.id} style={styles.card}>
            <div>
              <p style={styles.title}>{w.title}</p>
              <p style={styles.date}>Date: {w.date}</p>
            </div>
            <span style={{
              ...styles.badge,
              backgroundColor: statusColor[w.status] + '22',
              color: statusColor[w.status],
            }}>
              {w.status}
            </span>
          </div>
        ))}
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
  content: { padding: '2rem', maxWidth: '800px', margin: '0 auto' },
  heading: { fontSize: '24px', color: '#1a1a2e', marginBottom: '1.5rem' },
  card: {
    backgroundColor: '#fff', padding: '1.25rem 1.5rem', borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '1rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  title: { fontWeight: '600', fontSize: '16px', color: '#1a1a2e', margin: 0 },
  date: { fontSize: '13px', color: '#888', margin: '4px 0 0' },
  badge: {
    padding: '5px 14px', borderRadius: '20px',
    fontSize: '13px', fontWeight: '500',
  },
};

export default WorkshopList;