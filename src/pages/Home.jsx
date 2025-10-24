import React from 'react';

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to Techno Restro 🍽️</h1>
      <p style={styles.text}>Delicious food, seamless experience. Login or Signup to get started!</p>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2rem',
    color: '#333',
  },
  text: {
    fontSize: '1.2rem',
    color: '#666',
  },
};

export default Home;
