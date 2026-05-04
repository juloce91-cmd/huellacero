<template>
  <div class="contenedor">
    <h1>Guias de seguridad y privacidad</h1>
    <p class="texto-suave">
      Aprende a proteger tu información personal y reducir tu huella digital.
      Estas guias son públicas, no necesitas registrarte para leerlas.
    </p>

    <div class="filtros mt">
      <div class="campo">
        <label for="busqueda">Buscar</label>
        <input id="busqueda" type="search" v-model="busqueda" placeholder="Título o categoria...">
      </div>
      <div class="campo">
        <label for="categoria">Categoría</label>
        <select id="categoria" v-model="categoria">
          <option value="">Todas</option>
          <option v-for="c in categorias" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
    </div>

    <div v-if="cargando" class="texto-centro mt-2 texto-suave">Cargando guias...</div>
    <div v-else-if="guiasFiltradas.length === 0" class="texto-centro mt-2 texto-suave">
      No hay guias que coincidan con la busqueda.
    </div>
    <div v-else class="lista mt-2">
      <article v-for="g in guiasFiltradas" :key="g.id_guia" class="tarjeta-guia">
        <span class="etiqueta">{{ g.categoria }}</span>
        <h3>
          <router-link :to="{ name: 'guia-detalle', params: { id: g.id_guia } }">
            {{ g.titulo }}
          </router-link>
        </h3>
        <p class="texto-suave meta">
          Por {{ g.autor }} &middot; {{ formatearFecha(g.fecha_publicacion) }}
        </p>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../api.js';
import { notificarError } from '../../store.js';

const guias = ref([]);
const cargando = ref(true);
const busqueda = ref('');
const categoria = ref('');

const categorias = computed(() => {
  const set = new Set(guias.value.map(g => g.categoria));
  return [...set].sort();
});

const guiasFiltradas = computed(() => {
  const q = busqueda.value.trim().toLowerCase();
  return guias.value.filter(g => {
    if (categoria.value && g.categoria !== categoria.value) return false;
    if (q && !(`${g.titulo} ${g.categoria}`.toLowerCase().includes(q))) return false;
    return true;
  });
});

function formatearFecha(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

onMounted(async () => {
  try {
    guias.value = await api.get('/api/guias');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
});
</script>

<style scoped>
.filtros {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
}

.lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.tarjeta-guia {
  background: white;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  padding: 1.25rem;
  box-shadow: var(--sombra);
  transition: transform var(--transicion), box-shadow var(--transicion);
}
.tarjeta-guia:hover {
  transform: translateY(-2px);
  box-shadow: var(--sombra-fuerte);
}

.tarjeta-guia h3 { margin: .5rem 0 .25rem; }
.meta { font-size: .85rem; }

@media (max-width: 600px) {
  .filtros { grid-template-columns: 1fr; }
}
</style>
