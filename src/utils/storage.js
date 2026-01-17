/**
 * Local Storage Utilities
 * 
 * Helper functions to store and retrieve user email from browser's local storage.
 * This is a simple way to track which user is logged in.
 * 
 * Note: In a real application, you'd use proper authentication tokens.
 * For this beginner-friendly app, we're using localStorage with email.
 */

const STORAGE_KEY = 'career_mentor_user';

/**
 * Save user email to local storage
 */
export const saveUser = (email) => {
  localStorage.setItem(STORAGE_KEY, email);
};

/**
 * Get user email from local storage
 */
export const getUser = () => {
  return localStorage.getItem(STORAGE_KEY);
};

/**
 * Remove user from local storage (logout)
 */
export const removeUser = () => {
  localStorage.removeItem(STORAGE_KEY);
};

/**
 * Check if user is logged in
 */
export const isLoggedIn = () => {
  return !!getUser();
};
