<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuth } from '../composables/useAuth';
import { useAsync } from '../composables/useAsync';
import { uploadContent } from '../services/PhotoService';
import { getGenres } from '../services/GenreService';
import type { Genre } from '../models/Genre';

const { currentUser } = useAuth();
const { isLoading, run } = useAsync();

const title = ref('');
const genresId = ref<number | null>(null);
const videoFile = ref<File | null>(null);
const photoFile = ref<File | null>(null);
const genres = ref<Genre[]>([]);

// Refs for file inputs to clear them after submit
const videoInput = ref<HTMLInputElement | null>(null);
const photoInput = ref<HTMLInputElement | null>(null);

// Modal ref
const closeButton = ref<HTMLButtonElement | null>(null);

const emit = defineEmits(['success']);

const handleVideoChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    videoFile.value = target.files[0];
  }
};

const handlePhotoChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    photoFile.value = target.files[0];
  }
};

const fetchGenres = async () => {
  try {
    genres.value = await getGenres();
  } catch (error) {
    console.error("Error al cargar géneros:", error);
  }
};

const handleSubmit = async () => {
  if (!currentUser.value) return;
  if (!title.value || !genresId.value || !videoFile.value) {
    alert('Por favor completa los campos obligatorios (Título, Género, Video).');
    return;
  }

  try {
    await run(uploadContent(title.value, genresId.value, videoFile.value, photoFile.value || undefined));
    
    // Reset form
    title.value = '';
    genresId.value = null;
    videoFile.value = null;
    photoFile.value = null;
    if (videoInput.value) videoInput.value.value = '';
    if (photoInput.value) photoInput.value.value = '';

    emit('success');
    alert('Contenido subido exitosamente!');
    
    // Close modal
    closeButton.value?.click();
    
  } catch (error) {
    console.error("Error al subir contenido:", error);
    alert('Hubo un problema al cargar el contenido.');
  }
};

onMounted(() => {
  fetchGenres();
});
</script>

<template>
  <div>
    <!-- Button trigger modal -->
    <button type="button" class="btn-upload" data-bs-toggle="modal" data-bs-target="#uploadModal">
      Subir Contenido
    </button>

    <!-- Modal -->
    <div class="modal fade" id="uploadModal" tabindex="-1" aria-labelledby="uploadModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="uploadModalLabel">Subir Nuevo Contenido</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" ref="closeButton"></button>
          </div>
          <div class="modal-body">
            
            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label for="title" class="form-label">Título *</label>
                <input 
                  type="text" 
                  id="title" 
                  v-model="title" 
                  class="form-control" 
                  required 
                  placeholder="Ingresa el título del video"
                >
              </div>

              <div class="mb-3">
                <label for="genresId" class="form-label">Género *</label>
                <select 
                  id="genresId" 
                  v-model="genresId" 
                  class="form-select" 
                  required
                >
                  <option :value="null" disabled>Selecciona un género...</option>
                  <option v-for="genre in genres" :key="genre.id" :value="genre.id">
                    {{ genre.genreName }}
                  </option>
                </select>
              </div>

              <div class="mb-3">
                <label for="videoFile" class="form-label">Archivo de Video *</label>
                <input 
                  type="file" 
                  id="videoFile" 
                  @change="handleVideoChange" 
                  class="form-control" 
                  accept="video/*" 
                  required
                  ref="videoInput"
                >
              </div>

              <div class="mb-3">
                <label for="photoFile" class="form-label">Imagen de Portada (Opcional)</label>
                <input 
                  type="file" 
                  id="photoFile" 
                  @change="handlePhotoChange" 
                  class="form-control" 
                  accept="image/*"
                  ref="photoInput"
                >
              </div>

              <button 
                type="submit" 
                class="btn btn-primary w-100" 
                :disabled="isLoading"
              >
                <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                {{ isLoading ? 'Subiendo...' : 'Subir Contenido' }}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.btn-upload {
  padding: 12px 24px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s, background-color 0.3s;
}

.btn-upload:hover {
  transform: scale(1.05);
  background-color: #218838;
}

.modal-header {
  border-bottom: 2px solid #28a745;
}

.modal-title {
  color: #28a745;
  font-weight: bold;
}
</style>