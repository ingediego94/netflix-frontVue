<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useAsync } from '../composables/useAsync';
import { getContents, deleteContent, saveHistoryProgress } from '../services/PhotoService';
import type { Content } from '../models/Content';

// Componentes
import UsersListComponent from '../components/UsersListComponent.vue';
import UploadComponent from '../components/UploadComponent.vue';
import InfoCard from '../components/InfoCard.vue';
import VideoPlayer from '../components/VideoPlayer.vue';

const { currentUser, logout } = useAuth();
const router = useRouter();
const { isLoading, run } = useAsync();
const contents = ref<Content[]>([]);
const showPlayer = ref(false);
const currentContent = ref<Content | null>(null);

const handleLogout = () => {
  logout();
  router.push('/login');
};

// Función para cargar/refrescar la galería
const loadGallery = async () => {
  try {
    contents.value = await run(getContents());
  } catch (error) {
    console.error("Error al cargar galería:", error);
  }
};

const handleDelete = async (id: number) => {
  if (confirm("¿Estás seguro de que quieres eliminar este contenido?")) {
    try {
      await deleteContent(id);
      // Remove from UI
      contents.value = contents.value.filter(c => c.id !== id);
    } catch (error) {
      console.error("Error al eliminar contenido:", error);
      alert("Error al eliminar el contenido.");
    }
  }
};

const openPlayer = (id: number) => {
  const content = contents.value.find(c => c.id === id);
  if (content && content.video) {
    currentContent.value = content;
    showPlayer.value = true;
  }
};

const closePlayer = () => {
  showPlayer.value = false;
  currentContent.value = null;
};

const handleSaveProgress = async (progress: number) => {
  if (currentUser.value && currentContent.value) {
    try {
      await saveHistoryProgress(currentUser.value.id, currentContent.value.video.id, progress);
    } catch (error) {
      console.error("Error al guardar progreso:", error);
    }
  }
};

const formatDate = (dateString?: string): string => {
  if (!dateString) return 'Sin fecha';
  const d = new Date(dateString);
  return isNaN(d.getTime()) ? 'Fecha inválida' : d.toLocaleDateString();
};

onMounted(loadGallery);
</script>

<template>
  <div class="users-container">
    <div class="header">
      <h2 class="form-title text-center">Panel de Administrador</h2>
      <div class="user-info text-center mb-3">
        <p class="mb-1">Bienvenido: <strong>{{ currentUser?.name }}</strong></p>
        <span class="role-badge">Admin</span>
      </div>
      
      <div class="d-flex justify-content-between align-items-center w-100 mt-2">
        <UsersListComponent />
        <UploadComponent @success="loadGallery" />
        <button @click="handleLogout" class="logout-btn">Cerrar Sesión</button>
      </div>
    </div>

    <div class="row g-4 mt-2">
      <div v-if="isLoading && contents.length === 0" class="col-12 text-center py-5">
        <div class="spinner-border text-primary"></div>
        <p>Actualizando recursos...</p>
      </div>

      <div class="col-md-4 position-relative" v-for="content in contents" :key="content.id">
        <InfoCard 
          :id="content.id"
          :titulo="content.title"
          :genero="content.genreName"
          :imagenUrl="content.video?.urlPicture"
          @play="openPlayer"
        />
        <!-- Botón de eliminar superpuesto -->
         <button 
           class="btn btn-danger btn-sm delete-btn"
           @click.stop="handleDelete(content.id)"
           title="Eliminar contenido"
         >
           <i class="bi bi-trash"></i>
         </button>
      </div>

      <div v-if="!isLoading && contents.length === 0" class="col-12 text-center">
        <p class="text-muted">No hay archivos para mostrar.</p>
      </div>
    </div>
    
    <!-- Video Player -->
    <VideoPlayer 
      v-if="currentContent && currentContent.video"
      :show="showPlayer"
      :videoUrl="currentContent.video.urlVideo"
      :title="currentContent.title"
      @close="closePlayer"
      @saveProgress="handleSaveProgress"
    />
  </div>
</template>

<style scoped>
.users-container {
  padding: 2rem;
  font-family: sans-serif;
  max-width: 1100px;
  margin: 0 auto;
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
  border-bottom: 2px solid blueviolet;
  padding-bottom: 1.5rem;
}

.form-title {
  color: rgb(102, 27, 173);
  font-size: 2rem;
}

.role-badge {
  background-color: blueviolet;
  color: white;
  padding: 2px 12px;
  border-radius: 12px;
  font-size: 0.85rem;
}

.logout-btn {
  padding: 8px 20px;
  background-color: #ff4757;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s;
}

.logout-btn:hover {
  background-color: #ff2e44;
}

.delete-btn {
  position: absolute;
  top: 10px;
  right: 25px; /* Offset to account for col padding + extra */
  z-index: 200;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 5px rgba(0,0,0,0.3);
}
</style>