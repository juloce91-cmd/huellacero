<template>
  <div>
    <h1>Mi perfil</h1>
    <p class="texto-suave">Datos de tu cuenta y opciones de seguridad.</p>

    <div class="grid mt">
      <!-- Datos personales -->
      <section class="tarjeta">
        <h3>Datos personales</h3>
        <form class="formulario" @submit.prevent="guardar">
          <div v-if="errorPerfil" class="error-formulario">{{ errorPerfil }}</div>
          <div class="campo">
            <label for="nombre">Nombre</label>
            <input id="nombre" type="text" v-model.trim="perfil.nombre" minlength="2" maxlength="100" required>
          </div>
          <div class="campo">
            <label for="email">Correo electrónico</label>
            <input id="email" type="email" v-model.trim="perfil.email" required>
          </div>
          <div class="campo">
            <label>Rol</label>
            <input :value="perfil.rol" disabled>
          </div>
          <div class="campo">
            <label>Fecha de registro</label>
            <input :value="formatearFecha(perfil.fecha_registro)" disabled>
          </div>
          <button class="btn" type="submit" :disabled="guardando">
            {{ guardando ? 'Guardando...' : 'Guardar cambios' }}
          </button>
        </form>
      </section>

      <!-- Cambio de contraseña -->
      <section class="tarjeta">
        <h3>Cambiar contraseña</h3>
        <form class="formulario" @submit.prevent="cambiarPassword">
          <div v-if="errorPassword" class="error-formulario">{{ errorPassword }}</div>
          <div class="campo">
            <label for="actual">Contraseña actual</label>
            <input id="actual" type="password" v-model="passwordActual" autocomplete="current-password" required>
          </div>
          <div class="campo">
            <label for="nueva">Nueva contraseña</label>
            <input id="nueva" type="password" v-model="passwordNueva" autocomplete="new-password" required>
            <span class="ayuda">
              Mínimo 8 caracteres con mayusculas, minusculas, número y un caracter especial.
            </span>
          </div>
          <div class="campo">
            <label for="confirmar">Confirmar nueva</label>
            <input id="confirmar" type="password" v-model="passwordConfirmar" autocomplete="new-password" required>
          </div>
          <button class="btn" type="submit" :disabled="cambiandoPassword">
            {{ cambiandoPassword ? 'Cambiando...' : 'Cambiar contraseña' }}
          </button>
        </form>
      </section>
    </div>

    <!-- Zona peligrosa -->
    <section class="tarjeta zona-peligro mt-2">
      <h3>Eliminar mi cuenta</h3>
      <p>
        Si eliminas tu cuenta perderas todos tus correos, cuentas, comprobaciones y tareas.
        Esta acción es irreversible.
      </p>
      <button class="btn btn-peligro" @click="eliminarCuenta">Eliminar mi cuenta</button>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../api.js';
import { estado, notificar, notificarError } from '../../store.js';

const router = useRouter();

const perfil = ref({});
const errorPerfil = ref(null);
const guardando = ref(false);

const passwordActual = ref('');
const passwordNueva = ref('');
const passwordConfirmar = ref('');
const errorPassword = ref(null);
const cambiandoPassword = ref(false);

async function cargar() {
  try {
    perfil.value = await api.get('/api/perfil');
  } catch (err) {
    notificarError(err);
  }
}

async function guardar() {
  errorPerfil.value = null;
  guardando.value = true;
  try {
    const r = await api.put('/api/perfil', {
      nombre: perfil.value.nombre,
      email: perfil.value.email
    });
    estado.usuario = r.usuario;
    notificar('Perfil actualizado', 'exito');
  } catch (err) {
    errorPerfil.value = err.message;
  } finally {
    guardando.value = false;
  }
}

async function cambiarPassword() {
  errorPassword.value = null;
  if (passwordNueva.value !== passwordConfirmar.value) {
    errorPassword.value = 'La confirmación no coincide';
    return;
  }
  cambiandoPassword.value = true;
  try {
    await api.put('/api/perfil/password', {
      passwordActual: passwordActual.value,
      passwordNueva: passwordNueva.value
    });
    notificar('Contraseña cambiada correctamente', 'exito');
    passwordActual.value = '';
    passwordNueva.value = '';
    passwordConfirmar.value = '';
  } catch (err) {
    errorPassword.value = err.message;
  } finally {
    cambiandoPassword.value = false;
  }
}

async function eliminarCuenta() {
  if (!confirm('Esta acción eliminara tu cuenta y todos tus datos. ¿Continuar?')) return;
  if (!confirm('¿Estas seguro? No se podra recuperar.')) return;
  try {
    await api.del('/api/perfil');
    estado.usuario = null;
    notificar('Cuenta eliminada', 'exito');
    router.push({ name: 'inicio' });
  } catch (err) {
    notificarError(err);
  }
}

function formatearFecha(iso) {
  return iso ? new Date(iso).toLocaleDateString('es-ES') : '';
}

onMounted(cargar);
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.25rem;
}

.zona-peligro {
  border-color: var(--color-error);
  background: #fff5f5;
}
.zona-peligro h3 { color: var(--color-error); }
</style>
