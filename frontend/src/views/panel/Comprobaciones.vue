<template>
  <div>
    <h1>Comprobaciones de brechas</h1>
    <p class="texto-suave">
      Lanza una comprobación sobre uno de tus correos para detectar si aparece
      en alguna de las brechas conocidas registradas en el sistema.
    </p>

    <!-- Lanzar nueva comprobación -->
    <section class="tarjeta mt">
      <h3>Lanzar una nueva comprobación</h3>
      <form class="formulario formulario-grid" @submit.prevent="lanzar">
        <div class="campo">
          <label for="correo">Correo a comprobar</label>
          <select id="correo" v-model="correoSeleccionado" required>
            <option value="">Selecciona un correo</option>
            <option v-for="c in correos" :key="c.id_correo" :value="c.id_correo">
              {{ c.email }}
            </option>
          </select>
          <span v-if="correos.length === 0" class="ayuda">
            Aún no tienes correos. <router-link to="/panel/correos">Añade uno aqui</router-link>.
          </span>
        </div>
        <button class="btn" type="submit" :disabled="lanzando || correos.length === 0">
          {{ lanzando ? 'Comprobando...' : 'Comprobar' }}
        </button>
      </form>
    </section>

    <!-- Listado de comprobaciones -->
    <section class="mt-2">
      <h3>Comprobaciones realizadas ({{ comprobaciones.length }})</h3>

      <div v-if="cargando" class="texto-suave">Cargando...</div>
      <div v-else-if="comprobaciones.length === 0" class="texto-suave">
        Aún no has lanzado ninguna comprobación.
      </div>
      <table v-else class="tabla">
        <thead>
          <tr>
            <th>Correo</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Brechas</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in comprobaciones" :key="c.id_comprobacion">
            <td>{{ c.correo }}</td>
            <td>{{ formatearFechaHora(c.fecha) }}</td>
            <td>
              <span :class="['etiqueta', estadoClase(c.estado)]">
                {{ c.estado }}
              </span>
            </td>
            <td>
              <strong v-if="c.num_brechas > 0" class="con-brechas">{{ c.num_brechas }}</strong>
              <span v-else class="texto-suave">Ninguna</span>
            </td>
            <td class="texto-derecha">
              <router-link
                :to="{ name: 'comprobacion-detalle', params: { id: c.id_comprobacion } }"
                class="btn btn-pequeno btn-secundario">
                Ver detalle
              </router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '../../api.js';
import { notificar, notificarError } from '../../store.js';

const router = useRouter();

const correos = ref([]);
const comprobaciones = ref([]);
const cargando = ref(true);
const correoSeleccionado = ref('');
const lanzando = ref(false);

async function cargar() {
  cargando.value = true;
  try {
    const [cs, comps] = await Promise.all([
      api.get('/api/correos'),
      api.get('/api/comprobaciones')
    ]);
    correos.value = cs;
    comprobaciones.value = comps;
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function lanzar() {
  if (!correoSeleccionado.value) return;
  lanzando.value = true;
  try {
    const r = await api.post('/api/comprobaciones', {
      id_correo: parseInt(correoSeleccionado.value)
    });
    if (r.num_brechas === 0) {
      notificar('Comprobación finalizada: no se han detectado brechas', 'exito');
    } else {
      notificar(`Se han detectado ${r.num_brechas} brecha(s) y generado ${r.num_tareas_generadas} tarea(s)`, 'aviso', 6000);
    }
    correoSeleccionado.value = '';
    router.push({ name: 'comprobacion-detalle', params: { id: r.id_comprobacion } });
  } catch (err) {
    notificarError(err);
  } finally {
    lanzando.value = false;
  }
}

function estadoClase(estado) {
  if (estado === 'completada') return 'exito';
  if (estado === 'error') return 'error';
  return 'aviso';
}

function formatearFechaHora(iso) {
  return iso ? new Date(iso).toLocaleString('es-ES') : '';
}

onMounted(cargar);
</script>

<style scoped>
.formulario-grid {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: end;
}

.con-brechas { color: var(--color-error); font-size: 1.05rem; }
.texto-derecha { text-align: right; }

@media (max-width: 600px) {
  .formulario-grid { grid-template-columns: 1fr; }
}
</style>
