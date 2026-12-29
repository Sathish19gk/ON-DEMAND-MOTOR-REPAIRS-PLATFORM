import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [, setToken] = useState(localStorage.getItem('token') || null);
  const [currentRequest, setCurrentRequest] = useState(null);
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(false);

  // ─── Notification System ────────────────────────────────────────────────────
  // Each notification: { id, type, vehicleType, issueType, description,
  //                       urgency, distance, customer, timestamp, read }
  const [notifications, setNotifications] = useState([]);
  // Queue of incoming job requests visible on MechanicDashboard
  const [liveJobQueue, setLiveJobQueue] = useState([
    { id: 'req_1', vehicleType: 'Car', issueType: 'Flat Tyre', desc: 'Flat tire on highway, Need urgent help.', distance: '0.8 km', customer: 'Rahul Sharma', status: 'requested', urgency: 'high' },
    { id: 'req_2', vehicleType: 'Bike', issueType: 'Chain Broken', desc: 'Chain broken in city center.', distance: '2.5 km', customer: 'Suresh Kumar', status: 'requested', urgency: 'medium' },
    { id: 'req_3', vehicleType: 'Car', issueType: 'Engine Issue', desc: "Engine won't start after rain.", distance: '1.2 km', customer: 'Amit Varma', status: 'requested', urgency: 'low' },
  ]);

  // Broadcast a newly submitted request as a notification to mechanics
  const broadcastRequest = useCallback(async (requestData) => {
    setLoading(true);
    try {
      const response = await api.post('/jobs/request', {
        customerId: user?.id,
        vehicleType: requestData.vehicleType.toUpperCase(),
        issueType: requestData.issueType,
        description: requestData.description,
        urgency: requestData.urgency.toUpperCase(),
        location: requestData.location,
        status: 'REQUESTED'
      });

      const savedJob = response.data;
      const notification = {
        id: savedJob.id,
        vehicleType: requestData.vehicleType === 'bike' ? 'Bike' : 'Car',
        issueType: requestData.issueType || 'General Issue',
        description: requestData.description || 'No details provided.',
        urgency: requestData.urgency || 'medium',
        distance: '0.3 km',
        customer: user?.name || 'Customer',
        timestamp: new Date().toISOString(),
        read: false,
      };

      setNotifications((prev) => [notification, ...prev]);

      const jobEntry = {
        id: savedJob.id,
        vehicleType: notification.vehicleType,
        issueType: notification.issueType,
        desc: notification.description,
        distance: notification.distance,
        customer: notification.customer,
        status: 'REQUESTED',
        urgency: notification.urgency.toLowerCase(),
      };
      setLiveJobQueue((prev) => [jobEntry, ...prev]);

      return savedJob;
    } catch (error) {
      console.error('Failed to broadcast request:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [user]);

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Poll for job updates if user is a customer and has an active request
  useEffect(() => {
    if (!user || user.role !== 'customer') return;

    const pollInterval = setInterval(async () => {
      try {
        const response = await api.get('/jobs/active');
        const activeJobs = response.data;
        
        // Find jobs belonging to this customer that were recently accepted
        activeJobs.forEach(job => {
          if (job.customerId === user.id && job.status === 'ASSIGNED') {
            // Check if we already notified about this assignment
            const alreadyNotified = notifications.some(n => n.id === job.id && n.type === 'JOB_ACCEPTED');
            if (!alreadyNotified) {
              const newNotif = {
                id: job.id,
                type: 'JOB_ACCEPTED',
                vehicleType: job.vehicleType === 'BIKE' ? 'Bike' : 'Car',
                issueType: job.issueType || 'Repair Request',
                description: `A mechanic has accepted your request and is on the way!`,
                timestamp: new Date().toISOString(),
                read: false,
              };
              setNotifications(prev => [newNotif, ...prev]);
            }
          }
        });
      } catch (err) {
        console.error('Error polling for job updates:', err);
      }
    }, 5000);

    return () => clearInterval(pollInterval);
  }, [user, notifications]);

  // Mock initial data
  useEffect(() => {
    setMechanics([
      { id: 'm1', name: 'Rahul Sharma', distance: '1.2 km', rating: 4.8, status: 'online', specialty: 'Car Engine' },
      { id: 'm2', name: 'Suresh Kumar', distance: '3.5 km', rating: 4.5, status: 'online', specialty: 'Bike Expert' },
      { id: 'm3', name: 'Amit Varma', distance: '0.8 km', rating: 4.9, status: 'online', specialty: 'Quick Patch' },
    ]);
  }, []);

  const signup = async (userData) => {
    setLoading(true);
    try {
      await api.post('/auth/signup', userData);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post('/auth/signin', { email, password });
      const { token, id, email: userEmail, role, fullName } = response.data;
      
      const userData = {
        id,
        email: userEmail,
        name: fullName,
        role: role.toLowerCase().replace('role_', '')
      };

      setUser(userData);
      setToken(token);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', token);
      
      return userData;
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);

    // For now we'll decode loosely (just an example)
    try {
      const decoded = JSON.parse(atob(newToken.split('.')[1]));
      const userData = {
        id: decoded.userId || 'oauth_user',
        name: decoded.sub,
        role: (decoded.role || 'customer').toLowerCase().replace('role_', '')
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (e) {
      console.error('Failed to decode token:', e);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AppContext.Provider value={{
      user,
      login,
      signup,
      logout,
      handleOAuthLogin,
      currentRequest,
      setCurrentRequest,
      mechanics,
      setMechanics,
      loading,
      setLoading,
      // Notification system
      notifications,
      unreadCount,
      broadcastRequest,
      markNotificationsRead,
      liveJobQueue,
      setLiveJobQueue,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
