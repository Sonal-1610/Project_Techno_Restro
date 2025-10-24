import React, { useEffect, useState } from 'react';
import API from '../services/api';
import MenuCard from '../components/MenuCard';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    API.get('/user/profile')
      .then((res) => setUser(res.data))
      .catch(() => alert('Unauthorized. Please login again.'));

    API.get('/menu')
      .then((res) => setMenu(res.data))
      .catch(() => alert('Failed to load menu'));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Dashboard</h2>
      {user ? (
        <div style={styles.card}>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <p>Loading user info...</p>
      )}

      <h3 style={{ marginTop: '2rem' }}>Menu Items</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {menu.map((item) => (
          <MenuCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    textAlign: 'center',
  },
  heading: {
    fontSize: '1.8rem',
    marginBottom: '1rem',
  },
  card: {
    border: '1px solid #ccc',
    padding: '1rem',
    borderRadius: '8px',
    backgroundColor: '#f0f0f0',
    display: 'inline-block',
    textAlign: 'left',
  },
};

export default Dashboard;
