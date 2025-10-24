import React from 'react';

const MenuCard = ({ item }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.name}>{item.name}</h3>
      <p style={styles.desc}>{item.description}</p>
      <p style={styles.price}>₹{item.price}</p>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '1rem',
    margin: '1rem',
    backgroundColor: '#fff',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    maxWidth: '300px',
  },
  name: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  desc: {
    fontSize: '1rem',
    color: '#555',
    marginBottom: '0.5rem',
  },
  price: {
    fontSize: '1rem',
    color: '#222',
  },
};

export default MenuCard;
