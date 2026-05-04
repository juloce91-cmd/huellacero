<template>
  <div>
    <h1>Mis tareas de seguridad</h1>
    <p class="texto-suave">
      Acciones recomendadas para mejorar tu seguridad. Cuando completes una,
      pulsa "Marcar completada" para actualizar tu informe.
    </p>

    <!-- Filtros -->
    <section class="filtros mt">
      <div class="campo">
        <label for="estado">Estado</label>
        <select id="estado" v-model="filtroEstado" @change="cargar">
          <option value="">Todos</option>
          <option value="pendiente">Pendientes</option>
          <option value="en_progreso">En progreso</option>
          <option value="completada">Completadas</option>
        </select>
      </div>
      <div class="campo">
        <label for="prioridad">Prioridad</label>
        <select id="prioridad" v-model="filtroPrioridad" @change="cargar">
          <option value="">Todas</option>
          <option value="alta">Alta</option>
          <option value="media">Media</option>
          <option value="baja">Baja</option>
        </select>
      </div>
    </section>

    <div v-if="cargando" class="texto-suave mt">Cargando...</div>
    <div v-else-if="tareas.length === 0" class="texto-suave mt-2 texto-centro">
      No hay tareas que coincidan con los filtros.
    </div>

    <section v-else class="lista-tareas mt-2">
      <article v-for="t in tareas" :key="t.id_tarea" class="tarjeta tarea" :class="'estado-' + t.estado">
        <div class="cabecera">
          <span :class="['etiqueta', 'prio-' + t.prioridad]">prioridad {{ t.prioridad }}</span>
          <span :class="['etiqueta', estadoClase(t.estado)]">{{ etiquetaEstado(t.estado) }}</span>
        </div>
        <h3>{{ t.descripcion }}</h3>
        <p class="texto-suave meta">
          Tipo: {{ t.tipo }}
          <span v-if="t.brecha"> &middot; Origen: {{ t.brecha }}</span>
          &middot; Creada el {{ formatearFecha(t.fecha_creacion) }}
        </p>

        <div class="acciones-tarea">
          <button v-if="t.estado === 'pendiente'"
                  class="btn btn-pequeno btn-secundario"
                  @click="cambiar(t, 'en_progreso')">
            Marcar en progreso
          </button>
          <button v-if="t.estado !== 'completada'"
                  class="btn btn-pequeno"
                  @click="cambiar(t, 'completada')">
            Marcar completada
          </button>
          <button v-if="t.estado === 'completada'"
                  class="btn btn-pequeno btn-secundario"
                  @click="cambiar(t, 'pendiente')">
            Reabrir
          </button>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../api.js';
import { notificar, notificarError } from '../../store.js';

const tareas = ref([]);
const cargando = ref(true);
const filtroEstado = ref('');
const filtroPrioridad = ref('');

async function cargar() {
  cargando.value = true;
  try {
    const params = new URLSearchParams();
    if (filtroEstado.value) params.set('estado', filtroEstado.value);
    if (filtroPrioridad.value) params.set('prioridad', filtroPrioridad.value);
    const url = '/api/tareas' + (params.toString() ? '?' + params.toString() : '');
    tareas.value = await api.get(url);
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function cambiar(tarea, nuevoEstado) {
  try {
    await api.put(`/api/tareas/${tarea.id_tarea}`, { estado: nuevoEstado });
    notificar('Tarea actualizada', 'exito');
    cargar();
  } catch (err) {
    notificarError(err);
  }
}

function estadoClase(estado) {
  if (estado === 'completada') return 'exito';
  if (estado === 'en_progreso') return 'aviso';
  return '';
}

function etiquetaEstado(estado) {
  return estado === 'en_progreso' ? 'en progreso' : estado;
}

function formatearFecha(iso) {
  return iso ? new Date(iso).toLocaleDateString('es-ES') : '';
}

onMounted(cargar);
</script>

<style scoped>
.filtros {
  display: grid;
  grid-template-columns: repeat(2, minmax(180px, 240px));
  gap: 1rem;
}

.lista-tareas {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.tarea {
  border-left: 4px solid var(--color-borde);
}
.tarea.estado-pendiente { border-left-color: var(--color-error); }
.tarea.estado-en_progreso { border-left-color: var(--color-aviso); }
.tarea.estado-completada {
  border-left-color: var(--color-exito);
  opacity: .7;
}

.cabecera {
  display: flex;
  gap: .5rem;
  margin-bottom: .5rem;
}

.tarea h3 {
  margin: .25rem 0;
  font-size: 1.05rem;
  color: var(--color-texto);
}

.meta { font-size: .85rem; }

.acciones-tarea {
  display: flex;
  gap: .5rem;
  flex-wrap: wrap;
  margin-top: .75rem;
}

.prio-alta { background: var(--color-error-fondo); color: var(--color-error); }
.prio-media { background: var(--color-aviso-fondo); color: var(--color-aviso); }
.prio-baja { background: #e0f2fe; color: #075985; }
</style>
