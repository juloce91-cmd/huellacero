<template>
  <div>
    <h1>Comprobaciones del sistema</h1>
    <p class="texto-suave">
      Listado de las comprobaciones de brechas que han realizado los usuarios.
      Usa esta vista para detectar incidencias o usuarios con riesgo elevado.
    </p>

    <div class="filtros mt">
      <div class="campo">
        <label for="busqueda">Buscar por correo o usuario</label>
        <input id="busqueda" type="search" v-model="busqueda" placeholder="ejemplo@correo.com">
      </div>
    </div>

    <div v-if="cargando" class="texto-suave mt">Cargando...</div>

    <div v-else-if="comprobacionesFiltradas.length === 0" class="texto-suave mt-2 texto-centro">
      No hay comprobaciones que coincidan con la búsqueda.
    </div>

    <table v-else class="tabla mt">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Usuario</th>
          <th>Correo comprobado</th>
          <th>Estado</th>
          <th>Brechas</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in comprobacionesFiltradas" :key="c.id_comprobacion">
          <td>{{ formatearFechaHora(c.fecha) }}</td>
          <td>{{ c.usuario }}</td>
          <td>{{ c.correo }}</td>
          <td>
            <span :class="['etiqueta', estadoClase(c.estado)]">{{ c.estado }}</span>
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

    <p class="mt texto-suave" v-if="comprobaciones.length > 0">
      Total: {{ comprobaciones.length }} comprobaciones registradas en el sistema (últimas 200).
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../../api.js';
import { notificarError } from '../../../store.js';

const comprobaciones = ref([]);
const cargando = ref(true);
const busqueda = ref('');

const comprobacionesFiltradas = computed(() => {
  const q = busqueda.value.trim().toLowerCase();
  if (!q) return comprobaciones.value;
  return comprobaciones.value.filter(c =>
    c.correo.toLowerCase().includes(q) ||
    (c.usuario || '').toLowerCase().includes(q)
  );
});

function estadoClase(estado) {
  if (estado === 'completada') return 'exito';
  if (estado === 'error') return 'error';
  return 'aviso';
}

function formatearFechaHora(iso) {
  return iso ? new Date(iso).toLocaleString('es-ES') : '';
}

onMounted(async () => {
  try {
    comprobaciones.value = await api.get('/api/comprobaciones/admin');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
});
</script>

<style scoped>
.filtros {
  max-width: 360px;
}

.con-brechas { color: var(--color-error); font-size: 1.05rem; }
.texto-derecha { text-align: right; }
</style>
