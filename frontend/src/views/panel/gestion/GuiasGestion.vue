<template>
  <div>
    <h1>Gestión de guías</h1>
    <p class="texto-suave">
      Crea, edita y publica las guías educativas que verán los usuarios.
      Las guías marcadas como inactivas no aparecen en la sección pública.
    </p>

    <!-- Formulario crear / editar -->
    <section class="tarjeta mt">
      <h3>{{ idEditando ? 'Editar guía' : 'Nueva guía' }}</h3>
      <form class="formulario" @submit.prevent="guardar">
        <div v-if="errorForm" class="error-formulario">{{ errorForm }}</div>

        <div class="campo">
          <label for="titulo">Título</label>
          <input id="titulo" type="text" v-model.trim="form.titulo" maxlength="255" required>
        </div>

        <div class="campo">
          <label for="categoria">Categoría</label>
          <input id="categoria" type="text" v-model.trim="form.categoria" maxlength="100" required>
        </div>

        <div class="campo">
          <label for="contenido">Contenido</label>
          <textarea id="contenido" v-model="form.contenido" rows="8" required></textarea>
          <span class="ayuda">
            Separa los párrafos con un salto de línea. Los usuarios verán el texto formateado.
          </span>
        </div>

        <div class="campo">
          <label class="check-fila">
            <input type="checkbox" v-model="form.activa">
            Guía activa (visible para usuarios)
          </label>
        </div>

        <div class="acciones-form">
          <button class="btn" type="submit" :disabled="guardando">
            {{ guardando ? 'Guardando...' : (idEditando ? 'Guardar cambios' : 'Publicar guía') }}
          </button>
          <button v-if="idEditando" class="btn btn-secundario" type="button" @click="cancelar">
            Cancelar
          </button>
        </div>
      </form>
    </section>

    <!-- Listado -->
    <section class="mt-2">
      <h3>Guías registradas ({{ guias.length }})</h3>
      <div v-if="cargando" class="texto-suave">Cargando...</div>
      <table v-else class="tabla">
        <thead>
          <tr>
            <th>Título</th>
            <th>Categoría</th>
            <th>Autor</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="g in guias" :key="g.id_guia">
            <td><strong>{{ g.titulo }}</strong></td>
            <td>{{ g.categoria }}</td>
            <td>{{ g.autor }}</td>
            <td>{{ formatearFecha(g.fecha_publicacion) }}</td>
            <td>
              <span :class="['etiqueta', g.activa ? 'exito' : '']">
                {{ g.activa ? 'activa' : 'inactiva' }}
              </span>
            </td>
            <td class="acciones">
              <button class="btn btn-pequeno btn-secundario" @click="editar(g)">Editar</button>
              <button class="btn btn-pequeno btn-secundario" @click="alternarActiva(g)">
                {{ g.activa ? 'Desactivar' : 'Activar' }}
              </button>
              <button class="btn btn-pequeno btn-peligro" @click="eliminar(g)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../../api.js';
import { notificar, notificarError } from '../../../store.js';

const guias = ref([]);
const cargando = ref(true);

const formVacio = () => ({ titulo: '', categoria: '', contenido: '', activa: true });
const form = ref(formVacio());
const idEditando = ref(null);
const guardando = ref(false);
const errorForm = ref(null);

async function cargar() {
  cargando.value = true;
  try {
    guias.value = await api.get('/api/guias');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function editar(g) {
  // Cargamos el detalle completo para tener el contenido
  try {
    const completa = await api.get(`/api/guias/${g.id_guia}`);
    idEditando.value = g.id_guia;
    form.value = {
      titulo: completa.titulo,
      categoria: completa.categoria,
      contenido: completa.contenido,
      activa: !!completa.activa
    };
    errorForm.value = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    notificarError(err);
  }
}

function cancelar() {
  idEditando.value = null;
  form.value = formVacio();
  errorForm.value = null;
}

async function guardar() {
  errorForm.value = null;
  guardando.value = true;
  try {
    if (idEditando.value) {
      await api.put(`/api/guias/${idEditando.value}`, {
        titulo: form.value.titulo,
        categoria: form.value.categoria,
        contenido: form.value.contenido,
        activa: form.value.activa
      });
      notificar('Guía actualizada', 'exito');
    } else {
      await api.post('/api/guias', {
        titulo: form.value.titulo,
        categoria: form.value.categoria,
        contenido: form.value.contenido,
        activa: form.value.activa
      });
      notificar('Guía publicada', 'exito');
    }
    cancelar();
    cargar();
  } catch (err) {
    errorForm.value = err.message;
  } finally {
    guardando.value = false;
  }
}

async function alternarActiva(g) {
  try {
    await api.put(`/api/guias/${g.id_guia}`, { activa: !g.activa });
    notificar(g.activa ? 'Guía desactivada' : 'Guía activada', 'exito');
    cargar();
  } catch (err) {
    notificarError(err);
  }
}

async function eliminar(g) {
  if (!confirm(`¿Eliminar la guía "${g.titulo}"? Esta acción es irreversible.`)) return;
  try {
    await api.del(`/api/guias/${g.id_guia}`);
    notificar('Guía eliminada', 'exito');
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
.acciones-form {
  display: flex;
  gap: .5rem;
  flex-wrap: wrap;
}

.acciones {
  display: flex;
  gap: .35rem;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.check-fila {
  display: flex;
  align-items: center;
  gap: .5rem;
  font-weight: normal;
  cursor: pointer;
}
.check-fila input { width: auto; }

textarea {
  font-family: inherit;
  resize: vertical;
}
</style>
