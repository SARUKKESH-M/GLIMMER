import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { notificationService } from '../services/notificationService';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [userNotifications, setUserNotifications] = useState([]);

  // Local UI Toast notifications
  const addNotification = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);

    if (duration) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Backend API notifications
  const fetchUserNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await notificationService.getNotifications();
      if (res?.status === 'success' && res.data) {
        setUserNotifications(res.data);
      }
    } catch (err) {
      console.warn('[NotificationContext] Failed to fetch notifications:', err.message);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUserNotifications();
      const interval = setInterval(fetchUserNotifications, 15000);
      return () => clearInterval(interval);
    } else {
      setUserNotifications([]);
    }
  }, [isAuthenticated, fetchUserNotifications]);

  const markNotificationAsRead = async (notificationId) => {
    if (!isAuthenticated) return;
    try {
      await notificationService.markAsRead(notificationId);
      await fetchUserNotifications();
    } catch (err) {
      console.error('[NotificationContext] Failed to mark notification read:', err);
    }
  };

  const markAllNotificationsAsRead = async () => {
    if (!isAuthenticated) return;
    try {
      await notificationService.markAllAsRead();
      await fetchUserNotifications();
    } catch (err) {
      console.error('[NotificationContext] Failed to mark all notifications read:', err);
    }
  };

  const unreadCount = userNotifications.filter((n) => !n.is_read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        addNotification,
        removeNotification,
        userNotifications,
        unreadCount,
        fetchUserNotifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};
