<template>
  <div>
    <h1>Estadísticas del sistema</h1>
    <p class="texto-suave">
      Vista global del uso de HUELLACERO. Datos agregados de todos los usuarios.
    </p>

    <div v-if="cargando" class="texto-suave mt">Cargando estadísticas...</div>

    <div v-else-if="stats">
      <!-- Cifras principales -->
      <section class="resumen mt">
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_usuarios }}</div>
          <div class="etiqueta-cifra">Usuarios totales</div>
          <div class="texto-suave info-extra">
            {{ stats.usuarios_activos }} activos
          </div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_correos }}</div>
          <div class="etiqueta-cifra">Correos vigilados</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_cuentas }}</div>
          <div class="etiqueta-cifra">Cuentas online</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_comprobaciones }}</div>
          <div class="etiqueta-cifra">Comprobaciones</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_brechas }}</div>
          <div class="etiqueta-cifra">Brechas en catálogo</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ stats.total_tareas }}</div>
          <div class="etiqueta-cifra">Tareas generadas</div>
          <div class="texto-suave info-extra">
            {{ stats.tareas_completadas }} completadas
          </div>
        </article>
      </section>

      <!-- Usuarios por rol -->
      <section class="bloque mt-2">
        <h3>Usuarios por rol</h3>
        <table class="tabla">
          <thead>
            <tr><th>Rol</th><th>Cantidad</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in stats.usuarios_por_rol" :key="r.rol">
              <td>
                <span :class="['etiqueta', etiquetaRol(r.rol)]">{{ r.rol }}</span>
              </td>
              <td><strong>{{ r.n }}</strong></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Top brechas -->
      <section v-if="stats.top_brechas.length > 0" class="bloque mt-2">
        <h3>Brechas más detectadas</h3>
        <table class="tabla">
          <thead>
            <tr><th>Brecha</th><th>Apariciones</th></tr>
          </thead>
          <tbody>
            <tr v-for="b in stats.top_brechas" :key="b.nombre">
              <td>{{ b.nombre }}</td>
              <td><strong>{{ b.apariciones }}</strong></td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Registros por mes -->
      <section v-if="stats.registros_por_mes.length > 0" class="bloque mt-2">
        <h3>Nuevos registros por mes</h3>
        <div class="barras">
          <div v-for="m in mesesOrdenados" :key="m.mes" class="barra-fila">
            <div class="barra-mes">{{ formatearMes(m.mes) }}</div>
            <div class="barra-fondo">
              <div class="barra-relleno" :style="{ width: porcentaje(m.n) + '%' }">
                <span class="barra-valor">{{ m.n }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../../api.js';
import { notificarError } from '../../../store.js';

const stats = ref(null);
const cargando = ref(true);

const mesesOrdenados = computed(() => {
  if (!stats.value) return [];
  // El endpoint los devuelve descendentes; los mostramos cronológicos.
  return [...stats.value.registros_por_mes].sort((a, b) => a.mes.localeCompare(b.mes));
});

const maxRegistros = computed(() => {
  if (!stats.value) return 1;
  return Math.max(1, ...stats.value.registros_por_mes.map(m => m.n));
});

function porcentaje(n) {
  return Math.round((n / maxRegistros.value) * 100);
}

function formatearMes(mes) {
  // mes viene como "2026-02"
  const [a, m] = mes.split('-');
  const nombres = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${nombres[parseInt(m, 10) - 1] || m} ${a}`;
}

function etiquetaRol(rol) {
  if (rol === 'admin') return 'error';
  if (rol === 'gestor') return 'aviso';
  return 'exito';
}

onMounted(async () => {
  try {
    stats.value = await api.get('/api/admin/estadisticas');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
});
</script>

<style scoped>
.resumen {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.tarjeta-cifra {
  background: white;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  padding: 1.25rem;
  box-shadow: var(--sombra);
}

.cifra {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-acento);
  line-height: 1;
}

.etiqueta-cifra {
  font-size: .9rem;
  color: var(--color-texto-suave);
  margin-top: .25rem;
}

.info-extra {
  font-size: .85rem;
  margin-top: .35rem;
}

.bloque {
  max-width: 600px;
}

.barras {
  display: flex;
  flex-direction: column;
  gap: .5rem;
  margin-top: .75rem;
}

.barra-fila {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: .75rem;
  align-items: center;
}

.barra-mes {
  font-size: .9rem;
  color: var(--color-texto-suave);
}

.barra-fondo {
  background: var(--color-borde);
  border-radius: var(--radio);
  height: 26px;
  overflow: hidden;
}

.barra-relleno {
  background: var(--color-primario);
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 .5rem;
  color: white;
  font-weight: 600;
  font-size: .85rem;
  min-width: 30px;
  transition: width .3s ease;
}
</style>
