<template>
  <div>
    <h1>Mis cuentas online</h1>
    <p class="texto-suave">
      Registra las cuentas que tienes en distintos servicios para tener una vision
      completa de tu huella digital.
    </p>

    <section class="tarjeta mt">
      <h3>Añadir una cuenta</h3>
      <form class="formulario formulario-grid" @submit.prevent="anadir">
        <div class="campo">
          <label for="servicio">Servicio</label>
          <select id="servicio" v-model="nuevoServicio" required>
            <option value="">Selecciona un servicio</option>
            <option v-for="s in servicios" :key="s.id_servicio" :value="s.id_servicio">
              {{ s.nombre }} ({{ s.categoria }})
            </option>
          </select>
        </div>
        <div class="campo">
          <label for="usuario">Nombre de usuario</label>
          <input id="usuario" type="text" v-model.trim="nuevoUsuario" maxlength="150" required>
        </div>
        <button class="btn" type="submit" :disabled="anadiendo">
          {{ anadiendo ? 'Añadiendo...' : 'Añadir cuenta' }}
        </button>
      </form>
    </section>

    <section class="mt-2">
      <h3>Cuentas registradas ({{ cuentas.length }})</h3>
      <div v-if="cargando" class="texto-suave">Cargando...</div>
      <div v-else-if="cuentas.length === 0" class="texto-suave">
        Aún no has registrado ninguna cuenta.
      </div>
      <table v-else class="tabla">
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Categoría</th>
            <th>Usuario</th>
            <th>Estado</th>
            <th>Fecha alta</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in cuentas" :key="c.id_cuenta">
            <td>{{ c.servicio }}</td>
            <td>{{ c.categoria }}</td>
            <td>
              <input v-if="editando === c.id_cuenta"
                     type="text"
                     v-model="usuarioEdit"
                     class="input-edicion">
              <span v-else>{{ c.nombre_usuario }}</span>
            </td>
            <td>
              <span :class="['etiqueta', c.activa ? 'exito' : '']">
                {{ c.activa ? 'activa' : 'cerrada' }}
              </span>
            </td>
            <td>{{ formatearFecha(c.fecha_alta) }}</td>
            <td class="acciones">
              <template v-if="editando === c.id_cuenta">
                <button class="btn btn-pequeno" @click="guardarEdicion(c)">Guardar</button>
                <button class="btn btn-pequeno btn-secundario" @click="cancelar">Cancelar</button>
              </template>
              <template v-else>
                <button class="btn btn-pequeno btn-secundario" @click="empezarEdicion(c)">Editar</button>
                <button class="btn btn-pequeno btn-secundario" @click="alternarActiva(c)">
                  {{ c.activa ? 'Cerrar' : 'Reactivar' }}
                </button>
                <button class="btn btn-pequeno btn-peligro" @click="eliminar(c)">Eliminar</button>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../api.js';
import { notificar, notificarError } from '../../store.js';

const cuentas = ref([]);
const servicios = ref([]);
const cargando = ref(true);

const nuevoServicio = ref('');
const nuevoUsuario = ref('');
const anadiendo = ref(false);

const editando = ref(null);
const usuarioEdit = ref('');

async function cargar() {
  cargando.value = true;
  try {
    const [cs, ss] = await Promise.all([
      api.get('/api/cuentas'),
      api.get('/api/servicios')
    ]);
    cuentas.value = cs;
    servicios.value = ss;
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function anadir() {
  if (!nuevoServicio.value || !nuevoUsuario.value) return;
  anadiendo.value = true;
  try {
    await api.post('/api/cuentas', {
      id_servicio: parseInt(nuevoServicio.value),
      nombre_usuario: nuevoUsuario.value
    });
    notificar('Cuenta añadida', 'exito');
    nuevoServicio.value = '';
    nuevoUsuario.value = '';
    cargar();
  } catch (err) {
    notificarError(err);
  } finally {
    anadiendo.value = false;
  }
}

function empezarEdicion(c) {
  editando.value = c.id_cuenta;
  usuarioEdit.value = c.nombre_usuario;
}

function cancelar() {
  editando.value = null;
}

async function guardarEdicion(c) {
  try {
    await api.put(`/api/cuentas/${c.id_cuenta}`, { nombre_usuario: usuarioEdit.value });
    notificar('Cuenta actualizada', 'exito');
    editando.value = null;
    cargar();
  } catch (err) {
    notificarError(err);
  }
}

async function alternarActiva(c) {
  try {
    await api.put(`/api/cuentas/${c.id_cuenta}`, { activa: !c.activa });
    notificar(c.activa ? 'Cuenta marcada como cerrada' : 'Cuenta reactivada', 'exito');
    cargar();
  } catch (err) {
    notificarError(err);
  }
}

async function eliminar(c) {
  if (!confirm(`¿Eliminar tu cuenta en ${c.servicio} (${c.nombre_usuario})?`)) return;
  try {
    await api.del(`/api/cuentas/${c.id_cuenta}`);
    notificar('Cuenta eliminada', 'exito');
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
.formulario-grid {
  display: grid;
  grid-template-columns: 2fr 2fr auto;
  gap: 1rem;
  align-items: end;
}

.input-edicion {
  padding: .3rem .5rem;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  font: inherit;
  width: 100%;
}

.acciones {
  display: flex;
  gap: .35rem;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media (max-width: 800px) {
  .formulario-grid { grid-template-columns: 1fr; }
}
</style>
