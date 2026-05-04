<template>
  <div class="contenedor-pequeno contenedor-articulo">
    <p>
      <router-link to="/guias">&larr; Volver a las guias</router-link>
    </p>

    <div v-if="cargando" class="texto-centro texto-suave">Cargando...</div>
    <div v-else-if="error" class="error-formulario">{{ error }}</div>
    <article v-else-if="guia">
      <span class="etiqueta">{{ guia.categoria }}</span>
      <h1>{{ guia.titulo }}</h1>
      <p class="meta texto-suave">
        Por {{ guia.autor }} &middot; {{ formatearFecha(guia.fecha_publicacion) }}
      </p>

      <div class="contenido">
        <p v-for="(parrafo, i) in parrafos" :key="i">{{ parrafo }}</p>
      </div>
    </article>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../../api.js';

const route = useRoute();

const guia = ref(null);
const cargando = ref(true);
const error = ref(null);

const parrafos = computed(() => {
  if (!guia.value?.contenido) return [];
  // Dividimos el contenido por saltos de linea o puntos seguidos
  // para mostrarlo en parrafos legibles.
  return guia.value.contenido
    .split(/\n+/)
    .map(p => p.trim())
    .filter(p => p.length > 0);
});

function formatearFecha(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

async function cargar(id) {
  cargando.value = true;
  error.value = null;
  guia.value = null;
  try {
    guia.value = await api.get(`/api/guias/${id}`);
  } catch (err) {
    error.value = err.message || 'No se pudo cargar la guia';
  } finally {
    cargando.value = false;
  }
}

onMounted(() => cargar(route.params.id));
watch(() => route.params.id, (nuevo) => { if (nuevo) cargar(nuevo); });
</script>

<style scoped>
.contenedor-articulo {
  max-width: 720px;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.meta {
  font-size: .9rem;
  margin-bottom: 1.5rem;
}

.contenido p {
  font-size: 1.05rem;
  line-height: 1.7;
  margin: .8rem 0;
}
</style>
