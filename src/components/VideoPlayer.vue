<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch, computed } from 'vue';

const props = defineProps<{
  videoUrl: string;
  title: string;
  show: boolean;
  initialTime?: number;
}>();

const emit = defineEmits(['close', 'saveProgress']);

const videoRef = ref<HTMLVideoElement | null>(null);
const isPlaying = ref(false);
const currentTime = ref(0);
const duration = ref(0);
const volume = ref(1);
const playbackRate = ref(1.0);
const showControls = ref(true);
let controlsTimeout: number | undefined;

const formattedTime = computed(() => {
  const format = (s: number) => {
    const minutes = Math.floor(s / 60);
    const seconds = Math.floor(s % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };
  return `${format(currentTime.value)} / ${format(duration.value)}`;
});

const togglePlay = () => {
  if (videoRef.value) {
    if (videoRef.value.paused) {
      videoRef.value.play();
      isPlaying.value = true;
    } else {
      videoRef.value.pause();
      isPlaying.value = false;
    }
  }
};

const handleTimeUpdate = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime;
  }
};

const handleLoadedMetadata = () => {
  if (videoRef.value) {
    duration.value = videoRef.value.duration;
    if (props.initialTime) {
      videoRef.value.currentTime = props.initialTime;
    }
  }
};

const seek = (seconds: number) => {
  if (videoRef.value) {
    videoRef.value.currentTime += seconds;
  }
};

const setSpeed = (rate: number) => {
  if (videoRef.value) {
    videoRef.value.playbackRate = rate;
    playbackRate.value = rate;
  }
};

const handleSeekbarChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (videoRef.value) {
    videoRef.value.currentTime = parseFloat(target.value);
  }
};

const handleVolumeChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if(videoRef.value) {
        videoRef.value.volume = parseFloat(target.value);
        volume.value = parseFloat(target.value);
    }
}

const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
};

const closePlayer = () => {
  if (videoRef.value) {
    videoRef.value.pause();
    emit('saveProgress', Math.floor(videoRef.value.currentTime));
  }
  emit('close');
};

const showControlsTemporarily = () => {
  showControls.value = true;
  clearTimeout(controlsTimeout);
  controlsTimeout = setTimeout(() => {
    if (isPlaying.value) showControls.value = false;
  }, 3000);
};

watch(() => props.show, (newVal) => {
  if (newVal) {
    // Reset state if needed
    isPlaying.value = true; // Auto play
    setTimeout(() => {
        if(videoRef.value) videoRef.value.play().catch(() => isPlaying.value = false);
    }, 100);
  }
});

onMounted(() => {
  document.addEventListener('mousemove', showControlsTemporarily);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousemove', showControlsTemporarily);
});
</script>

<template>
  <div v-if="show" class="video-player-overlay">
    <div class="video-container" @mousemove="showControlsTemporarily">
      <video
        ref="videoRef"
        :src="videoUrl"
        class="video-element"
        @timeupdate="handleTimeUpdate"
        @loadedmetadata="handleLoadedMetadata"
        @click="togglePlay"
        @ended="closePlayer"
      ></video>

      <!-- Top Bar: Title and Close -->
      <div class="top-bar" :class="{ 'fade-out': !showControls }">
        <h4 class="video-title">{{ title }}</h4>
        <button class="btn-close-custom" @click="closePlayer">✕</button>
      </div>

      <!-- Bottom Controls -->
      <div class="controls-bar" :class="{ 'fade-out': !showControls }">
        
        <!-- Timeline -->
        <div class="timeline-container">
            <input 
                type="range" 
                min="0" 
                :max="duration" 
                :value="currentTime" 
                class="timeline-slider"
                @input="handleSeekbarChange"
            >
        </div>

        <div class="controls-row">
            <div class="left-controls">
                <button @click="togglePlay" class="control-btn">
                    <i :class="isPlaying ? 'bi bi-pause-fill' : 'bi bi-play-fill'"></i>
                </button>
                <button @click="seek(-10)" class="control-btn">-10s</button>
                <button @click="seek(10)" class="control-btn">+10s</button>
                <span class="time-display">{{ formattedTime }}</span>
                
                <div class="volume-container">
                    <i class="bi bi-volume-up-fill control-icon"></i>
                    <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step="0.1" 
                        :value="volume" 
                        @input="handleVolumeChange"
                        class="volume-slider"
                    >
                </div>
            </div>

            <div class="right-controls">
                <div class="speed-control dropdown dropup">
                    <button class="control-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                        {{ playbackRate }}x
                    </button>
                    <ul class="dropdown-menu dropdown-menu-dark">
                        <li><a class="dropdown-item" href="#" @click.prevent="setSpeed(1.25)">1.25x</a></li>
                        <li><a class="dropdown-item" href="#" @click.prevent="setSpeed(1.5)">1.5x</a></li>
                        <li><a class="dropdown-item" href="#" @click.prevent="setSpeed(1.7)">1.7x</a></li>
                        <li><a class="dropdown-item" href="#" @click.prevent="setSpeed(2.0)">2.0x</a></li>
                         <li><a class="dropdown-item" href="#" @click.prevent="setSpeed(1.0)">Normal</a></li>
                    </ul>
                </div>
                <button @click="toggleFullscreen" class="control-btn">
                    <i class="bi bi-fullscreen"></i>
                </button>
            </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.video-player-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: black;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.video-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.video-element {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.top-bar {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  transition: opacity 0.5s;
}

.btn-close-custom {
    background: transparent;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
}

.controls-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
  color: white;
  transition: opacity 0.5s;
}

.fade-out {
  opacity: 0;
}

.timeline-container {
    width: 100%;
    margin-bottom: 10px;
}

.timeline-slider {
    width: 100%;
    cursor: pointer;
    accent-color: red; /* Netflix red */
}

/* Customizing range input for webkit to look more like Netflix */
input[type=range].timeline-slider {
  height: 6px;
  background: #555;
  border-radius: 5px;
  outline: none;
}

.controls-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.left-controls, .right-controls {
    display: flex;
    align-items: center;
    gap: 15px;
}

.control-btn {
    background: transparent;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 5px 10px;
}

.control-btn:hover {
    color: #cccccc;
}

.time-display {
    font-family: monospace;
    font-size: 1rem;
}

.volume-container {
    display: flex;
    align-items: center;
    gap: 10px;
}

.volume-slider {
    width: 80px;
    accent-color: white;
}
</style>
