import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './ClientDashboard.css';

function ClientDashboard() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clientUserId, setClientUserId] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.username) {
      console.log('Logged in as credential_user:', user.username, 'ID:', user.userId);
      fetchClientUserAndDevices();
    }
  }, [user]);

  const fetchClientUserAndDevices = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Step 1: Get all users from User Management Service
      console.log('Fetching users to find client_user ID...');
      const usersResponse = await axios.get(
        'http://localhost/api/users',
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      // Step 2: Find the client_user by username
      const clientUser = usersResponse.data.find(u => u.username === user.username);
      
      if (!clientUser) {
        console.error('Client user not found in User Management Service');
        setError('User profile not found. Please contact administrator.');
        setLoading(false);
        return;
      }
      
      console.log('Found client_user:', clientUser);
      console.log('client_user ID:', clientUser.id);
      setClientUserId(clientUser.id);
      
      // Step 3: Fetch devices for this client_user ID
      console.log('Fetching devices for client_user ID:', clientUser.id);
      const devicesResponse = await axios.get(
        `http://localhost/api/devices/user/${clientUser.id}`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      console.log('Devices found:', devicesResponse.data);
      setDevices(devicesResponse.data);
    } catch (error) {
      console.error('Error:', error);
      console.error('Error response:', error.response?.data);
      setError(error.response?.data?.error || 'Failed to load devices');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="client-dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Energy Management System</h1>
          <div className="navbar-right">
            <span>Welcome, {user?.username}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="section">
          <div className="section-header">
            <h2>My Devices</h2>
            <span className="device-count">{devices.length} device(s)</span>
          </div>

          {loading ? (
            <div className="loading">Loading devices...</div>
          ) : error ? (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={fetchClientUserAndDevices} className="btn-primary">Retry</button>
            </div>
          ) : devices.length === 0 ? (
            <div className="no-devices">
              <div className="no-devices-icon">⚡</div>
              <h3>No devices assigned yet</h3>
              <p>Contact your administrator to assign devices to your account.</p>
              {clientUserId && (
                <p style={{marginTop: '10px', fontSize: '14px', color: '#999'}}>
                  Your Profile ID: {clientUserId}
                </p>
              )}
            </div>
          ) : (
            <div className="devices-grid">
              {devices.map((device) => (
                <div key={device.id} className="device-card">
                  <div className="device-header">
                    <div className="device-icon">⚡</div>
                    <div className="device-title">
                      <h3>{device.name}</h3>
                      <p>{device.description}</p>
                    </div>
                  </div>
                  <div className="device-details">
                    <div className="detail-row">
                      <span className="detail-label">Device ID:</span>
                      <span className="detail-value">#{device.id}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Max Consumption:</span>
                      <span className="detail-value">{device.maxConsumption} kWh</span>
                    </div>
                    {device.location && (
                      <div className="detail-row">
                        <span className="detail-label">Location:</span>
                        <span className="detail-value">{device.location}</span>
                      </div>
                    )}
                    {device.manufacturer && (
                      <div className="detail-row">
                        <span className="detail-label">Manufacturer:</span>
                        <span className="detail-value">{device.manufacturer}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClientDashboard;