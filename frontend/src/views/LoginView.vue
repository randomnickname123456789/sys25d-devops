<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth.ts';
import { useRouter } from 'vue-router';

const username = ref('admin');
const password = ref('password123');
const errorMessage = ref('');

const auth = useAuthStore();
const router = useRouter();
const API_URL = import.meta.env.VITE_APP_API_URL;

async function login(e: UIEvent) {
  e.preventDefault();

  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username.value, password: password.value }),
  });

  if (response.status !== 200) {
    console.error('Error logging in');
    errorMessage.value = 'Invalid credentials.';
    return;
  }

  const data = await response.json();

  if (Object.prototype.hasOwnProperty.call(data, 'token')) {
    auth.login(data.token);

    await router.push('/dashboard');
  }
}
</script>

<template>
  <div>
    <div class="bg-red-400 p-4 text-red-950" v-if="errorMessage">{{ errorMessage }}</div>

    <h2>Logga in</h2>

    <form>
      <label>
        <span>Användarnamn:</span>
        <input type="text" autocomplete="username" v-model="username" />
      </label>

      <label>
        <span>Lösenord:</span>
        <input type="password" autocomplete="new-password" v-model="password" />
      </label>

      <button @click="login">Logga in</button>
    </form>
  </div>
</template>

<style scoped>
@reference "../styles/style.css";

form {
  @apply max-w-96 mx-auto;
}

label {
  @apply grid grid-cols-[150px_auto] items-center gap-2 mb-2;
}

input {
  @apply border px-2 py-1;
}

button {
  @apply bg-orange-500 font-bold px-4 py-2 rounded;
}
</style>
