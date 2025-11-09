// utils/notifications.js
/**
 * Notification utility functions
 * Sends notifications via Socket.IO
 */

const sendNotification = (io, userSockets, userId, notification) => {
  const socketId = userSockets.get(userId.toString());
  if (socketId) {
    io.to(socketId).emit('notification', notification);
    return true;
  }
  return false;
};

const createNotification = (type, message, data = {}) => {
  return {
    type,
    message,
    data,
    timestamp: new Date().toISOString(),
    read: false
  };
};

module.exports = {
  sendNotification,
  createNotification
};

