<template>
  <div>
    <h1>Mis correos electronicos</h1>
    <p class="texto-suave">
      Añade los correos que quieras vigilar. Después podras lanzar comprobaciones
      desde la seccion de Comprobaciones para ver si han aparecido en alguna brecha.
    </p>

    <section class="tarjeta mt">
      <h3>Añadir un correo nuevo</h3>
      <form class="formulario inline" @submit.prevent="anadir">
        <div class="campo flex-1">
          <label for="email">Correo electrónico</label>
          <input id="email" type="email" v-model.trim="nuevoEmail" placeholder="ejemplo@correo.com" required>
        </div>
        <button class="btn" type="submit" :disabled="anadiendo">
          {{ anadiendo ? 'Añadiendo...' : 'Añadir' }}
        </button>
      </form>
    </section>

    <section class="mt-2">
      <h3>Correos registrados ({{ correos.length }})</h3>
      <div v-if="cargando" class="texto-suave">Cargando...</div>
      <div v-else-if="correos.length === 0" class="texto-suave">
        Aún no has añadido ningun correo.
      </div>
      <table v-else class="tabla">
        <thead>
          <tr>
            <th>Correo</th>
            <th>Estado</th>
            <th>Fecha de alta</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in correos" :key="c.id_correo">
            <td>{{ c.email }}</td>
            <td>
              <span :class="['etiqueta', c.verificado ? 'exito' : 'aviso']">
                {{ c.verificado ? 'verificado' : 'pendiente' }}
              </span>
            </td>
            <td>{{ formatearFecha(c.fecha_alta) }}</td>
            <td class="acciones">
              <button class="btn btn-pequeno btn-peligro" @click="eliminar(c)">
                Eliminar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../api.js';
import { notificar, notificarError } from '../../store.js';

const correos = ref([]);
const cargando = ref(true);
const nuevoEmail = ref('');
const anadiendo = ref(false);

async function cargar() {
  cargando.value = true;
  try {
    correos.value = await api.get('/api/correos');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function anadir() {
  if (!nuevoEmail.value) return;
  anadiendo.value = true;
  try {
    await api.post('/api/correos', { email: nuevoEmail.value });
    notificar('Correo añadido', 'exito');
    nuevoEmail.value = '';
    cargar();
  } catch (err) {
    notificarError(err);
  } finally {
    anadiendo.value = false;
  }
}

async function eliminar(c) {
  if (!confirm(`¿Eliminar el correo ${c.email}? También se borraran sus comprobaciones.`)) return;
  try {
    await api.del(`/api/correos/${c.id_correo}`);
    notificar('Correo eliminado', 'exito');
    cargar();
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
.formulario.inline {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  gap: 1rem;
}
.flex-1 { flex: 1; }
.acciones { text-align: right; }

@media (max-width: 600px) {
  .formulario.inline { flex-direction: column; align-items: stretch; }
  .formulario.inline .btn { width: 100%; }
}
</style>
