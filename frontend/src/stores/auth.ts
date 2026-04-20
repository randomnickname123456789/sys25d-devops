import { acceptHMRUpdate, defineStore } from 'pinia';
import { ref } from 'vue';

const API_URL = import.meta.env.VITE_APP_API_URL;

const store = defineStore('auth', () => {
  const isLoggedIn = ref(false);

  function loggedIn() {
    return isLoggedIn.value;
  }

  function login(token: string) {
    isLoggedIn.value = true;

    localStorage.setItem('token', token);
  }

  function logout() {
    isLoggedIn.value = false;
  }

  async function validateLogin() {
    // Check if user is logged in
    const token = localStorage.getItem('token');

    if (!token) {
      console.warn('User not logged in, or token has expired.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      isLoggedIn.value = response.ok;

      return loggedIn();

    } catch (error) {
      console.error('Network error during auth check:', error);
    }
  }

  return { loggedIn, login, logout, validateLogin };
});

export { store as useAuthStore };

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(store, import.meta.hot));
}
