<script setup lang="ts">

import { useAuthStore } from '@/stores/auth.ts';

const auth = useAuthStore();

function validateToken() {
  auth.validateLogin();
}
</script>

<template>
  <div>
    <h2>Dashboard</h2>
    <br>
    <button @click="validateToken">Validate token</button>
  </div>
</template>

<style scoped>
button {
  background-color: orange;
  font-weight: bold;
}
</style>
