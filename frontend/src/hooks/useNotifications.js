import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { useAuth } from './useAuth';

export const useNotifications = (pollIntervalMs = 30000) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    
    try {
      const data = await api.get('/api/notifications');
      if (data.success && data.notifications) {
        setNotifications(data.notifications);
        const unread = data.notifications.filter(n => !n.read).length;
        setUnreadCount(unread);
      }
    } catch (err) {
      console.warn('Failed to fetch notifications:', err.message);
    }
  }, [isAuthenticated]);

  const markAsRead = async (id) => {
    try {
      const data = await api.put(`/api/notifications/${id}/read`);
      if (data.success) {
        setNotifications(prev =>
          prev.map(n => (n._id === id ? { ...n, read: true } : n))
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error('Failed to mark notification as read:', err.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      const data = await api.put('/api/notifications/read-all');
      if (data.success) {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        setUnreadCount(0);
      }
    } catch (err) {
      console.error('Failed to mark all notifications read:', err.message);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    setLoading(true);
    fetchNotifications().finally(() => setLoading(false));

    // Polling Interval for Background Sync
    const interval = setInterval(() => {
      fetchNotifications();
    }, pollIntervalMs);

    return () => clearInterval(interval);
  }, [isAuthenticated, fetchNotifications, pollIntervalMs]);

  return {
    notifications,
    unreadCount,
    loading,
    refetch: fetchNotifications,
    markAsRead,
    markAllAsRead
  };
};
