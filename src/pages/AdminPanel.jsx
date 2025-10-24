import React, { useState, useEffect } from 'react';
import API from '../services/api';
import MenuCard from '../components/MenuCard';

const AdminPanel = () => {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '' });
  const [editingItem, setEditingItem] = useState(null);

  const fetchMenu = () => {
    API.get('/menu')
      .then((res) => setMenu(res.data))
      .catch(() => alert('Failed to load menu'));
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await API.put(`/menu/${editingItem._id}`, form);
        alert('Item updated!');
      } else {
        await API.post('/menu', form);
        alert('Item added!');
      }
      setForm({ name: '', description: '', price: '' });
      setEditingItem(null);
      fetchMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      alert('Failed to submit item');
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/menu/${id}`);
      alert('Item deleted!');
      fetchMenu();
    } catch (err) {
      alert('Failed to delete item');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Admin Panel</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <button type="submit">
          {editingItem ? 'Update Item' : 'Add Item'}
        </button>
      </form>

      <h3 style={{ marginTop: '2rem' }}>Current Menu</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {menu.map((item) => (
          <div key={item._id} style={{ position: 'relative' }}>
            <MenuCard item={item} />
            <button
              onClick={() => handleDelete(item._id)}
              style={styles.deleteBtn}
            >
              Delete
            </button>
            <button
              onClick={() => {
                setForm({
                  name: item.name,
                  description: item.description,
                  price: item.price,
                });
                setEditingItem(item);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={styles.editBtn}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  form: {
    maxWidth: '400px',
    margin: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  deleteBtn: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    backgroundColor: 'red',
    color: 'white',
    border: 'none',
    padding: '5px',
    cursor: 'pointer',
  },
  editBtn: {
    position: 'absolute',
    top: '5px',
    right: '70px',
    backgroundColor: 'blue',
    color: 'white',
    border: 'none',
    padding: '5px',
    cursor: 'pointer',
  },
};

export default AdminPanel;
