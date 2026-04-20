<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth.ts';

const auth = useAuthStore();
const router = useRouter();

onMounted(async () => {
  const loggedIn = await auth.validateLogin();
  if (loggedIn) {
    await router.push('/dashboard');
  } else {
    await router.push('/login');
  }
});
</script>

<template>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
</style>
