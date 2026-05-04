<template>
  <div>
    <p>
      <router-link to="/panel/comprobaciones">&larr; Volver a comprobaciones</router-link>
    </p>

    <div v-if="cargando" class="texto-suave">Cargando...</div>
    <div v-else-if="error" class="error-formulario">{{ error }}</div>
    <div v-else-if="comprobacion">
      <h1>Detalle de la comprobación</h1>

      <section class="tarjeta">
        <div class="grid">
          <div>
            <p class="dato-label">Correo</p>
            <p class="dato-valor">{{ comprobacion.correo }}</p>
          </div>
          <div>
            <p class="dato-label">Fecha</p>
            <p class="dato-valor">{{ formatearFechaHora(comprobacion.fecha) }}</p>
          </div>
          <div>
            <p class="dato-label">Estado</p>
            <p class="dato-valor">
              <span :class="['etiqueta', comprobacion.estado === 'completada' ? 'exito' : 'aviso']">
                {{ comprobacion.estado }}
              </span>
            </p>
          </div>
          <div>
            <p class="dato-label">Fuente</p>
            <p class="dato-valor">{{ comprobacion.fuente }}</p>
          </div>
        </div>
      </section>

      <section class="mt-2">
        <h2 v-if="comprobacion.resultados.length === 0" class="exito-grande">
          No se han detectado brechas
        </h2>
        <h2 v-else>Brechas detectadas ({{ comprobacion.resultados.length }})</h2>

        <div class="lista-brechas">
          <article v-for="r in comprobacion.resultados" :key="r.id_resultado" class="tarjeta brecha">
            <div class="flex-entre">
              <h3 class="sin-margen">{{ r.brecha }}</h3>
              <span :class="['etiqueta', 'gravedad-' + r.gravedad]">
                gravedad {{ NOMBRES_GRAVEDAD[r.gravedad] }}
              </span>
            </div>
            <p class="texto-suave">
              Fecha de la brecha: {{ formatearFecha(r.fecha_brecha) }}
              <span v-if="r.registros_afectados">
                &middot; {{ r.registros_afectados.toLocaleString('es-ES') }} registros afectados
              </span>
            </p>
            <p v-if="r.descripcion">{{ r.descripcion }}</p>
            <p>
              <strong>Datos expuestos:</strong> {{ r.datos_expuestos }}
            </p>
          </article>
        </div>

        <div v-if="comprobacion.resultados.length > 0" class="aviso-tareas mt">
          <p>
            Se han generado tareas de seguridad recomendadas para corregir esta exposición.
            <router-link to="/panel/tareas">Ver mis tareas &rarr;</router-link>
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../../api.js';

const route = useRoute();

const comprobacion = ref(null);
const cargando = ref(true);
const error = ref(null);

const NOMBRES_GRAVEDAD = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  critica: 'Crítica'
};

async function cargar(id) {
  cargando.value = true;
  error.value = null;
  comprobacion.value = null;
  try {
    comprobacion.value = await api.get(`/api/comprobaciones/${id}`);
  } catch (err) {
    error.value = err.message || 'Error al cargar la comprobación';
  } finally {
    cargando.value = false;
  }
}

function formatearFecha(iso) {
  return iso ? new Date(iso).toLocaleDateString('es-ES') : '';
}
function formatearFechaHora(iso) {
  return iso ? new Date(iso).toLocaleString('es-ES') : '';
}

onMounted(() => cargar(route.params.id));
watch(() => route.params.id, (nuevo) => { if (nuevo) cargar(nuevo); });
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.dato-label {
  margin: 0;
  font-size: .8rem;
  color: var(--color-texto-suave);
  text-transform: uppercase;
  letter-spacing: .04em;
}
.dato-valor {
  margin: .25rem 0 0;
  font-size: 1.05rem;
  font-weight: 500;
}

.exito-grande {
  color: var(--color-exito);
  text-align: center;
  padding: 2rem;
  background: var(--color-exito-fondo);
  border-radius: var(--radio);
}

.lista-brechas {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.brecha h3 { color: var(--color-error); }

.aviso-tareas {
  background: var(--color-aviso-fondo);
  color: var(--color-aviso);
  padding: 1rem;
  border-radius: var(--radio);
  border-left: 4px solid var(--color-aviso);
}
.aviso-tareas a { color: var(--color-aviso); font-weight: 600; }

.sin-margen { margin: 0; }
</style>
