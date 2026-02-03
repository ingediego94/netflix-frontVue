<script setup lang="ts">
defineProps<{
  id: number;
  titulo: string;
  genero: string;
  imagenUrl: string;
}>();

const emit = defineEmits(['play']);
</script>

<template>
  <div class="card h-100 shadow-sm custom-card" @click="$emit('play', id)">
    <!-- Image Container with Aspect Ratio -->
    <div class="img-container">
        <img :src="imagenUrl" class="card-img-top" :alt="titulo" loading="lazy">
        <div class="play-overlay">
            <i class="bi bi-play-circle-fill"></i>
        </div>
    </div>
    
    <div class="card-body d-flex flex-column text-white pt-2 pb-2">
      <h6 class="card-title text-truncate mb-1" :title="titulo">{{ titulo }}</h6>
      <p class="card-text">
        <span class="genre-badge">{{ genero }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.custom-card {
  background-color: #141414; /* Netflix dark background */
  border: none;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  border-radius: 4px; /* Netflix-like radius */
}

/* Hover Effect: Scale Up */
.custom-card:hover {
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(138, 43, 226, 0.6); /* Purple glow */
  z-index: 100; /* Bring to front */
}

/* Neon Border Animation using a pseudo-element spinning behind */
.custom-card::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: conic-gradient(
    transparent, 
    transparent, 
    transparent, 
    blueviolet
  );
  transform-origin: center;
  animation: rotate 4s linear infinite;
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 0;
  pointer-events: none;
}

.custom-card:hover::before {
  opacity: 1;
}

/* Inner overlay to cover the center of the spinning gradient */
.custom-card::after {
  content: "";
  position: absolute;
  inset: 2px; /* Border width */
  background: #141414;
  border-radius: 4px;
  z-index: 0;
}

/* Ensure content stays above the "border" background */
.img-container, .card-body {
  position: relative;
  z-index: 1;
}

@keyframes rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.img-container {
    position: relative;
    height: 180px; /* Fixed height for consistency */
    width: 100%;
    overflow: hidden;
}

.card-img-top {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s;
}

.custom-card:hover .play-overlay {
    opacity: 1;
}

.play-overlay i {
    font-size: 3rem;
    color: white;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
}

.card-title {
    font-weight: bold;
    font-size: 1rem;
    margin-top: 0.5rem;
}

.genre-badge {
    font-size: 0.75rem;
    color: #b3b3b3;
    /* Optional: stylized badge */
    /* border: 1px solid #555; */
    /* padding: 0 4px; */
}
</style>