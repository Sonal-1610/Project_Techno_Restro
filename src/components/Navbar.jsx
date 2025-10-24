import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav style={styles.nav}>
    <h1 style={styles.logo}>Techno Restro</h1>
    <div style={styles.links}>
  <Link to="/">Home</Link>
  <Link to="/login">Login</Link>
  <Link to="/signup">Signup</Link>
  <Link to="/dashboard">Dashboard</Link>
  <button onClick={() => {
    localStorage.removeItem('token');
    alert('Logged out!');
    window.location.href = '/';
  }}>Logout</button>
</div>

  </nav>
);

const styles = {
  nav: {
    backgroundColor: '#333',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '1.5rem',
  },
  links: {
    display: 'flex',
    gap: '1rem',
  },
};

export default Navbar;
