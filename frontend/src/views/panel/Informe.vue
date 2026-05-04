<template>
  <div>
    <div class="flex-entre cabecera">
      <h1>Informe de huella digital</h1>
      <a class="btn" :href="'/api/informe/pdf'" target="_blank" rel="noopener">
        Descargar PDF
      </a>
    </div>
    <p class="texto-suave">
      Vista global del estado de tu privacidad. Incluye todos los datos en los
      que se basa el indicador de riesgo y las recomendaciones del panel.
    </p>

    <div v-if="cargando" class="texto-suave mt">Cargando informe...</div>

    <div v-else-if="informe">
      <!-- Tarjetas resumen -->
      <section class="resumen mt">
        <article class="tarjeta-cifra">
          <div class="cifra">{{ informe.correos }}</div>
          <div class="etiqueta-cifra">Correos monitorizados</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ informe.cuentas_activas }}</div>
          <div class="etiqueta-cifra">Cuentas activas</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ informe.brechas_distintas }}</div>
          <div class="etiqueta-cifra">Brechas distintas</div>
        </article>
        <article class="tarjeta-cifra">
          <div class="cifra">{{ informe.brechas_total }}</div>
          <div class="etiqueta-cifra">Apariciones totales</div>
        </article>
      </section>

      <!-- Riesgo -->
      <section class="bloque-riesgo mt-2 tarjeta">
        <div class="flex-entre">
          <div>
            <h3 class="sin-margen">Nivel de riesgo</h3>
            <p class="texto-suave sin-margen">Puntuación: {{ informe.puntuacion }}</p>
          </div>
          <span :class="['etiqueta-riesgo', 'riesgo-' + informe.nivel_riesgo]">
            {{ etiquetaNivel }}
          </span>
        </div>
      </section>

      <!-- Brechas por gravedad -->
      <section v-if="informe.gravedades.length > 0" class="mt-2">
        <h3>Brechas por gravedad</h3>
        <div class="barras">
          <div v-for="g in gravedadesOrdenadas" :key="g.gravedad" class="barra">
            <div class="barra-label">
              <span :class="['etiqueta', 'gravedad-' + g.gravedad]">{{ NOMBRES_GRAVEDAD[g.gravedad] }}</span>
              <span class="barra-valor">{{ g.n }}</span>
            </div>
            <div class="barra-fondo">
              <div :class="['barra-relleno', 'gravedad-' + g.gravedad]"
                   :style="{ width: porcentaje(g.n) + '%' }"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Correos y brechas -->
      <section v-if="informe.correos_lista.length > 0" class="mt-2">
        <h3>Tus correos vigilados</h3>
        <table class="tabla">
          <thead>
            <tr>
              <th>Correo</th>
              <th>Brechas detectadas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in informe.correos_lista" :key="c.id_correo">
              <td>{{ c.email }}</td>
              <td>
                <span v-if="c.brechas > 0" class="con-brechas">{{ c.brechas }}</span>
                <span v-else class="texto-suave">Ninguna</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <!-- Tareas -->
      <section class="mt-2">
        <h3>Estado de tareas</h3>
        <ul class="lista-estado">
          <li>Pendientes: <strong>{{ informe.tareas_pendientes }}</strong></li>
          <li>En progreso: <strong>{{ informe.tareas_en_progreso }}</strong></li>
          <li>Completadas: <strong>{{ informe.tareas_completadas }}</strong></li>
        </ul>
      </section>

      <p class="mt-2 texto-suave">
        Para descargar este informe en PDF, pulsa el botón "Descargar PDF" de la parte superior.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../api.js';
import { notificarError } from '../../store.js';

const informe = ref(null);
const cargando = ref(true);

const NOMBRES_NIVEL = {
  bajo: 'Bajo',
  medio: 'Medio',
  alto: 'Alto',
  critico: 'Crítico'
};
const NOMBRES_GRAVEDAD = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
  critica: 'Crítica'
};

const etiquetaNivel = computed(() => NOMBRES_NIVEL[informe.value?.nivel_riesgo] || '');

const gravedadesOrdenadas = computed(() => {
  if (!informe.value) return [];
  const orden = ['critica', 'alta', 'media', 'baja'];
  return [...informe.value.gravedades].sort(
    (a, b) => orden.indexOf(a.gravedad) - orden.indexOf(b.gravedad)
  );
});

const maxGravedad = computed(() => {
  if (!informe.value) return 1;
  return Math.max(1, ...informe.value.gravedades.map(g => g.n));
});

function porcentaje(n) {
  return Math.round((n / maxGravedad.value) * 100);
}

onMounted(async () => {
  try {
    informe.value = await api.get('/api/informe');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
});
</script>

<style scoped>
.cabecera { flex-wrap: wrap; gap: 1rem; }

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

.etiqueta-riesgo {
  display: inline-block;
  padding: .35rem .9rem;
  border-radius: 999px;
  font-weight: 600;
  text-transform: capitalize;
}
.riesgo-bajo { background: var(--color-exito-fondo); color: var(--color-exito); }
.riesgo-medio { background: var(--color-aviso-fondo); color: var(--color-aviso); }
.riesgo-alto { background: #fee2e2; color: #b91c1c; }
.riesgo-critico { background: #450a0a; color: white; }

.barras { display: flex; flex-direction: column; gap: .75rem; margin-top: .75rem; }
.barra-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: .25rem;
  font-size: .9rem;
}
.barra-valor { font-weight: 600; }
.barra-fondo {
  background: var(--color-borde);
  border-radius: 999px;
  height: 14px;
  overflow: hidden;
}
.barra-relleno { height: 100%; transition: width .3s ease; }
.barra-relleno.gravedad-baja { background: #38bdf8; }
.barra-relleno.gravedad-media { background: #f59e0b; }
.barra-relleno.gravedad-alta { background: #ef4444; }
.barra-relleno.gravedad-critica { background: #450a0a; }

.con-brechas { color: var(--color-error); font-weight: 600; }

.lista-estado {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.sin-margen { margin: 0; }
</style>
