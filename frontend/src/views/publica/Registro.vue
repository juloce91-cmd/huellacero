<template>
  <div class="contenedor-pequeno">
    <div class="tarjeta">
      <h1>Crear una cuenta</h1>
      <form class="formulario" @submit.prevent="enviar">
        <div v-if="error" class="error-formulario">{{ error }}</div>

        <div class="campo">
          <label for="nombre">Nombre</label>
          <input id="nombre" type="text" v-model.trim="nombre" minlength="2" maxlength="100" required>
        </div>

        <div class="campo">
          <label for="email">Correo electrónico</label>
          <input id="email" type="email" v-model.trim="email" autocomplete="email" required>
        </div>

        <div class="campo">
          <label for="password">Contraseña</label>
          <input id="password" type="password" v-model="password" autocomplete="new-password" required>
          <span class="ayuda">
            Mínimo 8 caracteres con mayusculas, minusculas, número y un caracter especial.
          </span>
        </div>

        <div class="campo">
          <label for="password2">Repite la contraseña</label>
          <input id="password2" type="password" v-model="password2" autocomplete="new-password" required>
        </div>

        <div class="campo">
          <label class="termino">
            <input type="checkbox" v-model="acepta" required>
            Acepto los terminos de uso y la politica de privacidad
          </label>
        </div>

        <button class="btn" type="submit" :disabled="enviando">
          {{ enviando ? 'Creando...' : 'Crear cuenta' }}
        </button>
      </form>

      <p class="texto-centro mt">
        &iquest;Ya tienes cuenta?
        <router-link to="/login">Inicia sesión</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../api.js';
import { notificar } from '../../store.js';

const router = useRouter();

const nombre = ref('');
const email = ref('');
const password = ref('');
const password2 = ref('');
const acepta = ref(false);
const error = ref(null);
const enviando = ref(false);

async function enviar() {
  error.value = null;
  if (password.value !== password2.value) {
    error.value = 'Las contraseñas no coinciden';
    return;
  }
  enviando.value = true;
  try {
    await api.post('/api/auth/registro', {
      nombre: nombre.value,
      email: email.value,
      password: password.value
    });
    notificar('Cuenta creada. Inicia sesión para entrar.', 'exito');
    router.push({ name: 'login' });
  } catch (err) {
    error.value = err.message || 'Error al crear la cuenta';
  } finally {
    enviando.value = false;
  }
}
</script>

<style scoped>
.termino {
  display: flex;
  align-items: center;
  gap: .5rem;
  font-weight: normal;
  font-size: .95rem;
  cursor: pointer;
}
.termino input { width: auto; }
</style>
