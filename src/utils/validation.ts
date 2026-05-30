import type { FormValues } from '../types/form';

export const validateSyncField = (name: keyof FormValues, value: string): string => {
  if (!value.trim()) {
    return `${name.charAt(0).toUpperCase() + name.slice(1)} is required.`;
  }

  if (name === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address.';
    }
  }

  if (name === 'password') {
    if (value.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
  }

  return '';
};

export const mockCheckUsernameUniqueness = (username: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username.toLowerCase() === 'offline') {
        reject(new Error('Network error. Server could not be reached.'));
        return;
      }
      
      const takenUsernames = ['admin', 'john_doe', 'react_dev'];
      const isTaken = takenUsernames.includes(username.toLowerCase());
      resolve(!isTaken);
    }, 1000);
  });
};