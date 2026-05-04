<template>
  <div>
    <h1>Hola, {{ estado.usuario?.nombre }}</h1>
    <p class="texto-suave">
      Resumen de tu huella digital y accesos rápidos a las acciones más importantes.
    </p>

    <div v-if="cargando" class="texto-suave mt">Cargando datos...</div>

    <div v-else-if="informe" class="resumen mt">
      <article class="tarjeta-cifra">
        <div class="cifra">{{ informe.correos }}</div>
        <div class="etiqueta-cifra">Correos monitorizados</div>
        <router-link to="/panel/correos" class="enlace">Gestionar &rarr;</router-link>
      </article>
      <article class="tarjeta-cifra">
        <div class="cifra">{{ informe.cuentas_activas }}</div>
        <div class="etiqueta-cifra">Cuentas online activas</div>
        <router-link to="/panel/cuentas" class="enlace">Gestionar &rarr;</router-link>
      </article>
      <article class="tarjeta-cifra">
        <div class="cifra">{{ informe.brechas_distintas }}</div>
        <div class="etiqueta-cifra">Brechas detectadas</div>
        <router-link to="/panel/comprobaciones" class="enlace">Ver &rarr;</router-link>
      </article>
      <article class="tarjeta-cifra">
        <div class="cifra">{{ informe.tareas_pendientes }}</div>
        <div class="etiqueta-cifra">Tareas pendientes</div>
        <router-link to="/panel/tareas" class="enlace">Ver &rarr;</router-link>
      </article>
    </div>

    <div v-if="informe" class="bloque-riesgo mt-2 tarjeta">
      <div class="flex-entre">
        <div>
          <h3 class="sin-margen">Nivel de riesgo</h3>
          <p class="texto-suave sin-margen">Puntuación calculada: {{ informe.puntuacion }}</p>
        </div>
        <span :class="['etiqueta-riesgo', 'riesgo-' + informe.nivel_riesgo]">
          {{ etiquetaNivel }}
        </span>
      </div>
      <p class="mt">{{ mensajeRiesgo }}</p>
    </div>

    <div class="acciones-rapidas mt-2">
      <router-link to="/panel/correos" class="btn">Añadir un correo</router-link>
      <router-link to="/panel/comprobaciones" class="btn btn-secundario">Lanzar una comprobación</router-link>
      <router-link to="/panel/informe" class="btn btn-secundario">Ver informe completo</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../api.js';
import { estado, notificarError } from '../../store.js';

const informe = ref(null);
const cargando = ref(true);

const NOMBRES_NIVEL = {
  bajo: 'Bajo',
  medio: 'Medio',
  alto: 'Alto',
  critico: 'Crítico'
};

const etiquetaNivel = computed(() => {
  return NOMBRES_NIVEL[informe.value?.nivel_riesgo] || '';
});

const mensajeRiesgo = computed(() => {
  if (!informe.value) return '';
  switch (informe.value.nivel_riesgo) {
    case 'bajo':
      return 'Tu huella digital está bastante controlada. Sigue revisando periódicamente tus correos y cuentas.';
    case 'medio':
      return 'Hay algunas brechas y tareas pendientes. Conviene que revises las acciones recomendadas.';
    case 'alto':
      return 'Se han detectado brechas con datos sensibles. Cambia las contraseñas afectadas y completa las tareas pendientes lo antes posible.';
    case 'critico':
      return 'Atención: tu exposición es elevada. Cambia inmediatamente las contraseñas y activa la verificación en dos pasos donde puedas.';
    default:
      return '';
  }
});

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
.resumen {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.tarjeta-cifra {
  background: white;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  padding: 1.25rem;
  box-shadow: var(--sombra);
  display: flex;
  flex-direction: column;
  gap: .25rem;
}

.cifra {
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--color-acento);
  line-height: 1;
}

.etiqueta-cifra {
  font-size: .9rem;
  color: var(--color-texto-suave);
}

.enlace {
  margin-top: .5rem;
  font-size: .9rem;
  color: var(--color-primario);
}

.etiqueta-riesgo {
  display: inline-block;
  padding: .35rem .9rem;
  border-radius: 999px;
  font-weight: 600;
  text-transform: capitalize;
  font-size: 1rem;
}
.riesgo-bajo { background: var(--color-exito-fondo); color: var(--color-exito); }
.riesgo-medio { background: var(--color-aviso-fondo); color: var(--color-aviso); }
.riesgo-alto { background: #fee2e2; color: #b91c1c; }
.riesgo-critico { background: #450a0a; color: white; }

.acciones-rapidas {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
}

.sin-margen { margin: 0; }
</style>
