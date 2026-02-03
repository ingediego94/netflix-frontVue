<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { useAsync } from '../composables/useAsync';

// Componentes
import UserProfile from '../components/UserProfile.vue';
import InfoCard from '../components/InfoCard.vue';
import VideoPlayer from '../components/VideoPlayer.vue';

// Servicios y Modelos
import { getContents, saveHistoryProgress } from '../services/PhotoService';
import type { Content } from '../models/Content';

const router = useRouter();
const { currentUser, logout } = useAuth();
const { isLoading, run } = useAsync();

const contents = ref<Content[]>([]);
const showPlayer = ref(false);
const currentContent = ref<Content | null>(null);

const handleLogout = () => {
  logout();
  router.push('/login');
};

const formatDate = (dateString: string | undefined): string => {
  if (!dateString) return 'Sin fecha';
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? 'Fecha inválida' : date.toLocaleDateString();
};

const openPlayer = (id: number) => {
  const content = contents.value.find(c => c.id === id);
  if (content && content.video) {
    currentContent.value = content;
    showPlayer.value = true;
    
    // Opcional: Registrar inicio si se desea, 
    // pero el requerimiento es "registrar cuando le de click... y registrar el progreso con el cual terminó".
    // saveHistoryProgress(currentUser.value!.id, content.video.id, 0); 
    // Lo dejaremos para el evento @saveProgress del player para optimizar.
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
      console.log(`Progreso guardado: ${progress}s para video ${currentContent.value.video.id}`);
    } catch (error) {
      console.error("Error al guardar progreso:", error);
    }
  }
};

onMounted(async () => {
  try {
    if (currentUser.value) {
      contents.value = await run(getContents());
    }
  } catch (error) {
    console.error("Error al obtener los recursos:", error);
  }
});
</script>

<template>
  <div class="container mt-5">
    <div v-if="currentUser" class="row justify-content-center">
      
      <div class="col-md-9 mb-4">
        <UserProfile 
          :nombre="currentUser.name" 
          :email="currentUser.email" 
          @logout="handleLogout" 
        />
      </div>

      <div v-if="isLoading" class="col-12 text-center my-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
        <p class="mt-2">Cargando recursos desde el servidor...</p>
      </div>

      <template v-else>
        <div class="col-md-4 mb-4" v-for="content in contents" :key="content.id">
          <InfoCard 
            :id="content.id"
            :titulo="content.title" 
            :genero="content.genreName"
            :imagenUrl="content.video?.urlPicture" 
            @play="openPlayer"
          />
        </div>

        <div v-if="contents.length === 0" class="col-12 text-center mt-4">
          <p class="text-muted">No se encontraron archivos en la galería.</p>
        </div>
      </template>

      <!-- Video Player Component -->
      <VideoPlayer 
        v-if="currentContent && currentContent.video"
        :show="showPlayer"
        :videoUrl="currentContent.video.urlVideo"
        :title="currentContent.title"
        @close="closePlayer"
        @saveProgress="handleSaveProgress"
      />

    </div>



    <div v-else class="row justify-content-center">
      <div class="col-md-6 text-center shadow p-5 bg-white rounded">
        <h2 class="text-danger">Acceso Denegado</h2>
        <p>Por favor, inicia sesión para continuar.</p>
        <router-link to="/login" class="btn btn-primary">Ir al Login</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1000px;
}

:deep(.card-img-top) {
  height: 200px;
  object-fit: cover;
  background-color: #f8f9fa; /* Fondo gris claro mientras carga el recurso */
}
</style>