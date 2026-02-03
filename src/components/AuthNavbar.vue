<script setup lang="ts">
import { useRoute } from 'vue-router';

// Only show on Login or Register
const route = useRoute();
const allowedRoutes = ['login', 'register'];
</script>

<template>
  <nav v-if="allowedRoutes.includes(route.name as string)" class="auth-navbar shadow-sm">
    <div class="container d-flex justify-content-center">
      <ul class="nav">
        <li class="nav-item">
          <RouterLink to="/login" class="nav-link" :class="{ active: route.name === 'login' }">Login</RouterLink>
        </li>
        <li class="nav-item">
          <RouterLink to="/register" class="nav-link" :class="{ active: route.name === 'register' }">Register</RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.auth-navbar {
  background-color: #343d46; /* Base dark color */
  padding: 15px 0;
  border-bottom: 2px solid blueviolet;
}

.nav-link {
  color: #a7adba;
  font-weight: bold;
  font-size: 1.1rem;
  margin: 0 10px;
  transition: all 0.3s;
}

.nav-link:hover, .nav-link.active {
  color: blueviolet;
  text-shadow: 0 0 10px rgba(138, 43, 226, 0.4);
}
</style>
