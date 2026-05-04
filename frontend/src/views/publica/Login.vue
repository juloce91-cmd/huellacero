<template>
  <div class="contenedor-pequeno">
    <div class="tarjeta">
      <h1>Iniciar sesión</h1>
      <form class="formulario" @submit.prevent="enviar">
        <div v-if="error" class="error-formulario">{{ error }}</div>

        <div class="campo">
          <label for="email">Correo electrónico</label>
          <input id="email" type="email" v-model.trim="email" autocomplete="email" required>
        </div>

        <div class="campo">
          <label for="password">Contraseña</label>
          <input id="password" type="password" v-model="password" autocomplete="current-password" required>
        </div>

        <button class="btn" type="submit" :disabled="enviando">
          {{ enviando ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <p class="texto-centro mt">
        &iquest;No tienes cuenta?
        <router-link to="/registro">Crear una cuenta</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { iniciarSesion, notificar } from '../../store.js';

const router = useRouter();
const route = useRoute();

const email = ref('');
const password = ref('');
const error = ref(null);
const enviando = ref(false);

async function enviar() {
  error.value = null;
  enviando.value = true;
  try {
    await iniciarSesion(email.value, password.value);
    notificar('Bienvenido a HUELLACERO', 'exito');
    const destino = route.query.redirect || '/panel';
    router.push(destino);
  } catch (err) {
    error.value = err.message || 'Error al iniciar sesión';
  } finally {
    enviando.value = false;
  }
}
</script>
