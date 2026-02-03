<script setup lang="ts">
import { RouterView } from 'vue-router'
import AuthNavbar from './components/AuthNavbar.vue';
</script>

<template>
  <AuthNavbar />
  <div class="main-content">
    <RouterView />
  </div>
</template>

<style>
/* Global Styles */
:root {
  --color-bg-dark: #343d46;
  --color-bg-light: #4f5b66;
  --color-item-bg: #4f5b66;
  --color-border: #65737e;
  --color-text-muted: #a7adba;
  --color-text-light: #c0c5ce;
  --color-accent: blueviolet;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--color-bg-dark);
  color: var(--color-text-light);
  min-height: 100vh;
  
  /* Complex Tech Background: Dark with subtle "hex" mesh influence */
  background-image: 
    radial-gradient(circle at 50% 50%, rgba(79, 91, 102, 0.4) 0%, rgba(52, 61, 70, 0.9) 80%),
    repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(255, 255, 255, 0.02) 20px),
    repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(255, 255, 255, 0.02) 20px);
  background-attachment: fixed;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #343d46; 
}
::-webkit-scrollbar-thumb {
  background: #65737e; 
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: blueviolet; 
}

/* Bootstrap overrides for dark theme coherence */
.card {
  background-color: var(--color-item-bg) !important;
  color: var(--color-text-light) !important;
  border: 1px solid var(--color-border) !important;
}

.modal-content {
  background-color: var(--color-bg-dark);
  color: var(--color-text-light);
  border: 1px solid var(--color-accent);
}

.modal-header, .modal-footer {
  border-color: var(--color-border);
}

.form-control, .form-select {
  background-color: #2a3138;
  border-color: var(--color-border);
  color: var(--color-text-light);
}

.form-control:focus, .form-select:focus {
  background-color: #2a3138;
  color: white;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 0.25rem rgba(138, 43, 226, 0.25);
}
</style>