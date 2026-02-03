<script setup lang="ts">
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { useAuth } from '../composables/useAuth';

    // Extraemos isLoading para controlar el estado visual
    const { login, message, isError, isLoading } = useAuth();
    const router = useRouter();

    const formData = ref({
        email: '',
        password: ''
    });

    const handleSubmit = async () => {
        const success = await login(formData.value);
        if (success) {
            // Obtenemos los datos que useAuth acaba de guardar
            const userSession = JSON.parse(localStorage.getItem("userSession") || '{}');

            console.log("Redirigiendo según su role...");

            if ( userSession.role === 1){
              router.push('/admin-home');     // Si es Admin
            } else {
              router.push('/dashboard');      // Si es User
            }
        }
    };
</script>

<template>
  <div class="page-container">
    <form class="general-form" @submit.prevent="handleSubmit">

      <h2 class="form-title">Login Form</h2>

      <p v-if="message" :style="{ color: isError ? 'red' : 'green', marginBottom: '10px' }">
        {{ message }}
      </p>

      <div class="boxes">
        <label class="form-labels" for="user_email-login">Email</label>
        <input 
          id="user_email-login" 
          v-model="formData.email" 
          type="email" 
          placeholder="Your email" 
          required 
          :disabled="isLoading"
        >
      </div>

      <div class="boxes">
        <label class="form-labels" for="user_password-login">Password</label>
        <input 
          id="user_password-login" 
          v-model="formData.password" 
          type="password" 
          placeholder="Your password" 
          required 
          :disabled="isLoading"
        >
      </div>

      <p class="login-prompt">Don't you have an account yet? <router-link to="/register">Register</router-link></p>

      <button class="submit-btn" type="submit" :disabled="isLoading">
        <span v-if="isLoading" class="spinner"></span>
        <span v-else>Login</span>
      </button>

    </form>
  </div>
</template>

<style scoped>
  .page-container{
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
  }

  .general-form {
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 2px solid blueviolet;
    border-radius: 12px;
    padding: 2.5rem;
    width: 100%;
    max-width: 450px; 
    /* Dark Theme Background */
    background-color: rgba(52, 61, 70, 0.95); /* #343d46 with opacity */
    box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(5px);
  }

  .form-title{
    font-size: 2.2rem;
    margin-bottom: 2rem;
    color: #c0c5ce;
    font-weight: 300;
    text-transform: uppercase;
    letter-spacing: 2px;
    border-bottom: 2px solid blueviolet;
    padding-bottom: 10px;
  }

  .boxes{
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    margin-bottom: 1.5rem;
  }

  .form-labels{
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    align-self: flex-start;
    color: #a7adba;
  }

  input{
    box-sizing: border-box;
    width: 100%;
    height: 3rem;
    /* Dark Input */
    background-color: #2a3138;
    border: 1px solid #65737e;
    border-radius: 6px;
    padding: 0 15px;
    transition: all 0.3s;
    font-size: 1.1rem;
    color: #c0c5ce;
  }

  input:focus{
    outline: none;
    border-color: blueviolet;
    box-shadow: 0 0 10px rgba(138, 43, 226, 0.3);
    background-color: #1e2329;
  }

  input::placeholder {
      color: #65737e;
  }

  /* Estilos mejorados del botón para soportar el spinner */
  .submit-btn{
    width: 100%;
    height: 3.5rem; 
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(45deg, blueviolet, #5f27cd);
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: bold;
    font-size: 1.1rem;
    transition: all 0.3s;
    margin-top: 1rem;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
  }

  .submit-btn:hover:not(:disabled){
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(138, 43, 226, 0.4);
    filter: brightness(1.1);
  }

  .submit-btn:disabled {
    background: #65737e;
    cursor: not-allowed;
    transform: none;
  }

  /* Spinner visualmente coherente */
  .spinner {
    width: 24px;
    height: 24px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .login-prompt{
    font-size: 0.95rem;
    margin: 1.5rem 0 0;
    color: #a7adba;
  }

  .login-prompt a {
      color: blueviolet;
      text-decoration: none;
      font-weight: bold;
      transition: color 0.3s;
  }
  
  .login-prompt a:hover {
      color: #d6a2e8;
      text-decoration: underline;
  }
</style>