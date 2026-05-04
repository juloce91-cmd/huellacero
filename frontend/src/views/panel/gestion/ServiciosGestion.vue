<template>
  <div>
    <h1>Catálogo de servicios</h1>
    <p class="texto-suave">
      Servicios online disponibles para que los usuarios asocien sus cuentas.
      Solo administradores y gestores pueden modificar este catálogo.
    </p>

    <!-- Formulario crear / editar -->
    <section class="tarjeta mt">
      <h3>{{ idEditando ? 'Editar servicio' : 'Añadir un servicio nuevo' }}</h3>
      <form class="formulario formulario-grid" @submit.prevent="guardar">
        <div v-if="errorForm" class="error-formulario col-todo">{{ errorForm }}</div>
        <div class="campo">
          <label for="nombre">Nombre</label>
          <input id="nombre" type="text" v-model.trim="form.nombre" maxlength="150" required>
        </div>
        <div class="campo">
          <label for="categoria">Categoría</label>
          <input id="categoria" type="text" v-model.trim="form.categoria" maxlength="100" required>
        </div>
        <div class="campo col-todo">
          <label for="url">URL</label>
          <input id="url" type="url" v-model.trim="form.url" maxlength="500" placeholder="https://...">
        </div>
        <div class="campo col-todo">
          <label for="descripcion">Descripción</label>
          <textarea id="descripcion" v-model.trim="form.descripcion" maxlength="2000" rows="2"></textarea>
        </div>
        <div class="acciones-form col-todo">
          <button class="btn" type="submit" :disabled="guardando">
            {{ guardando ? 'Guardando...' : (idEditando ? 'Guardar cambios' : 'Crear servicio') }}
          </button>
          <button v-if="idEditando" class="btn btn-secundario" type="button" @click="cancelar">
            Cancelar
          </button>
        </div>
      </form>
    </section>

    <!-- Listado -->
    <section class="mt-2">
      <h3>Servicios registrados ({{ servicios.length }})</h3>
      <div v-if="cargando" class="texto-suave">Cargando...</div>
      <table v-else class="tabla">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>URL</th>
            <th>Descripción</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in servicios" :key="s.id_servicio">
            <td><strong>{{ s.nombre }}</strong></td>
            <td>{{ s.categoria }}</td>
            <td>
              <a v-if="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">
                {{ acortarUrl(s.url) }}
              </a>
              <span v-else class="texto-suave">—</span>
            </td>
            <td class="celda-descripcion">{{ s.descripcion || '—' }}</td>
            <td class="acciones">
              <button class="btn btn-pequeno btn-secundario" @click="editar(s)">Editar</button>
              <button class="btn btn-pequeno btn-peligro" @click="eliminar(s)">Eliminar</button>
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

const servicios = ref([]);
const cargando = ref(true);

const formVacio = () => ({ nombre: '', categoria: '', url: '', descripcion: '' });
const form = ref(formVacio());
const idEditando = ref(null);
const guardando = ref(false);
const errorForm = ref(null);

async function cargar() {
  cargando.value = true;
  try {
    servicios.value = await api.get('/api/servicios');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

function editar(s) {
  idEditando.value = s.id_servicio;
  form.value = {
    nombre: s.nombre,
    categoria: s.categoria,
    url: s.url || '',
    descripcion: s.descripcion || ''
  };
  errorForm.value = null;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelar() {
  idEditando.value = null;
  form.value = formVacio();
  errorForm.value = null;
}

async function guardar() {
  errorForm.value = null;
  guardando.value = true;
  const cuerpo = {
    nombre: form.value.nombre,
    categoria: form.value.categoria,
    url: form.value.url || null,
    descripcion: form.value.descripcion || null
  };
  try {
    if (idEditando.value) {
      await api.put(`/api/servicios/${idEditando.value}`, cuerpo);
      notificar('Servicio actualizado', 'exito');
    } else {
      await api.post('/api/servicios', cuerpo);
      notificar('Servicio creado', 'exito');
    }
    cancelar();
    cargar();
  } catch (err) {
    errorForm.value = err.message;
  } finally {
    guardando.value = false;
  }
}

async function eliminar(s) {
  if (!confirm(`¿Eliminar el servicio ${s.nombre}?`)) return;
  try {
    await api.del(`/api/servicios/${s.id_servicio}`);
    notificar('Servicio eliminado', 'exito');
    cargar();
  } catch (err) {
    notificarError(err);
  }
}

function acortarUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

onMounted(cargar);
</script>

<style scoped>
.formulario-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.col-todo { grid-column: 1 / -1; }

.acciones-form {
  display: flex;
  gap: .5rem;
  flex-wrap: wrap;
}

.celda-descripcion {
  max-width: 280px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.acciones {
  display: flex;
  gap: .35rem;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media (max-width: 700px) {
  .formulario-grid { grid-template-columns: 1fr; }
}
</style>
