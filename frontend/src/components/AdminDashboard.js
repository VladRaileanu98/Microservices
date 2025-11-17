import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './AdminDashboard.css';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [devices, setDevices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({});
  const { user, logout } = useAuth();
  const navigate = useNavigate();

const API_BASE = 'http://localhost/api';

  useEffect(() => {
    fetchUsers();
    fetchDevices();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchDevices = async () => {
    try {
      const response = await axios.get(`${API_BASE}/devices`);
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    if (type === 'createUser') {
      setFormData({ username: '', email: '', fullName: '', role: 'CLIENT', address: '', phoneNumber: '', password: '' });
    } else if (type === 'editUser' && item) {
      setFormData({ ...item });
    } else if (type === 'createDevice') {
      setFormData({ name: '', description: '', maxConsumption: '', location: '', manufacturer: '', userId: '' });
    } else if (type === 'editDevice' && item) {
      setFormData({ ...item });
    } else if (type === 'assignDevice' && item) {
      setFormData({ userId: item.userId || '' });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setFormData({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'createUser') {
        await axios.post(`${API_BASE}/users`, formData);
        fetchUsers();
      } else if (modalType === 'editUser') {
        await axios.put(`${API_BASE}/users/${selectedItem.id}`, formData);
        fetchUsers();
      } else if (modalType === 'createDevice') {
        await axios.post(`${API_BASE}/devices`, {
          ...formData,
          maxConsumption: parseFloat(formData.maxConsumption),
          userId: formData.userId ? parseInt(formData.userId) : null
        });
        fetchDevices();
      } else if (modalType === 'editDevice') {
        await axios.put(`${API_BASE}/devices/${selectedItem.id}`, {
          ...formData,
          maxConsumption: formData.maxConsumption ? parseFloat(formData.maxConsumption) : undefined,
          userId: formData.userId ? parseInt(formData.userId) : undefined
        });
        fetchDevices();
      } else if (modalType === 'assignDevice') {
        await axios.put(`${API_BASE}/devices/${selectedItem.id}/assign`, {
          userId: parseInt(formData.userId)
        });
        fetchDevices();
      }
      closeModal();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      if (type === 'user') {
        await axios.delete(`${API_BASE}/users/${id}`);
        fetchUsers();
      } else if (type === 'device') {
        await axios.delete(`${API_BASE}/devices/${id}`);
        fetchDevices();
      }
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Error deleting item');
    }
  };

  return (
    <div className="admin-dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Energy Management System - Admin</h1>
          <div className="navbar-right">
            <span>Welcome, {user?.username}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
          <button
            className={`tab ${activeTab === 'devices' ? 'active' : ''}`}
            onClick={() => setActiveTab('devices')}
          >
            Devices
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'users' && (
            <div className="section">
              <div className="section-header">
                <h2>User Management</h2>
                <button onClick={() => openModal('createUser')} className="btn-primary">
                  Add New User
                </button>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Full Name</th>
                    <th>Role</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.fullName}</td>
                      <td><span className={`badge ${user.role.toLowerCase()}`}>{user.role}</span></td>
                      <td>{user.phoneNumber || '-'}</td>
                      <td>
                        <button onClick={() => openModal('editUser', user)} className="btn-edit">Edit</button>
                        <button onClick={() => handleDelete('user', user.id)} className="btn-delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'devices' && (
            <div className="section">
              <div className="section-header">
                <h2>Device Management</h2>
                <button onClick={() => openModal('createDevice')} className="btn-primary">
                  Add New Device
                </button>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Max Consumption (kWh)</th>
                    <th>Location</th>
                    <th>Assigned User</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {devices.map((device) => (
                    <tr key={device.id}>
                      <td>{device.id}</td>
                      <td>{device.name}</td>
                      <td>{device.description}</td>
                      <td>{device.maxConsumption}</td>
                      <td>{device.location || '-'}</td>
                      <td>
                        {device.userId ? (
                          users.find(u => u.id === device.userId)?.username || `User #${device.userId}`
                        ) : (
                          'Unassigned'
                        )}
                      </td>
                      <td>
                        <button onClick={() => openModal('editDevice', device)} className="btn-edit">Edit</button>
                        <button onClick={() => openModal('assignDevice', device)} className="btn-secondary">Assign</button>
                        <button onClick={() => handleDelete('device', device.id)} className="btn-delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {modalType === 'createUser' && 'Create New User'}
                {modalType === 'editUser' && 'Edit User'}
                {modalType === 'createDevice' && 'Create New Device'}
                {modalType === 'editDevice' && 'Edit Device'}
                {modalType === 'assignDevice' && 'Assign Device to User'}
              </h3>
              <button onClick={closeModal} className="btn-close">&times;</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-body">
              {(modalType === 'createUser' || modalType === 'editUser') && (
                <>
                  <div className="form-group">
                    <label>Username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  {modalType === 'createUser' && (
                    <div className="form-group">
                      <label>Password</label>
                        <input
                          type="password"
                          name="password"
                          value={formData.password || ''}
                          onChange={handleInputChange}
                          required
                          placeholder="Login password for this user"
                        />
                  </div>
                  )}
                  
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <select
                      name="role"
                      value={formData.role || 'CLIENT'}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="CLIENT">Client</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                </>
              )}

              {(modalType === 'createDevice' || modalType === 'editDevice') && (
                <>
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Max Consumption (kWh)</label>
                    <input
                      type="number"
                      step="0.01"
                      name="maxConsumption"
                      value={formData.maxConsumption || ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Manufacturer</label>
                    <input
                      type="text"
                      name="manufacturer"
                      value={formData.manufacturer || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Assign to User (Optional)</label>
                    <select
                      name="userId"
                      value={formData.userId || ''}
                      onChange={handleInputChange}
                    >
                      <option value="">Unassigned</option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.username} ({user.fullName})
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {modalType === 'assignDevice' && (
                <div className="form-group">
                  <label>Assign to User</label>
                  <select
                    name="userId"
                    value={formData.userId || ''}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a user</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.username} ({user.fullName})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="modal-footer">
                <button type="button" onClick={closeModal} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {modalType.startsWith('create') ? 'Create' : modalType === 'assignDevice' ? 'Assign' : 'Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;