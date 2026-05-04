<template>
  <div>
    <h1>Gestión de usuarios</h1>
    <p class="texto-suave">
      Administra los usuarios registrados en HUELLACERO.
      Puedes cambiar el rol de cada uno y activar o desactivar cuentas.
    </p>

    <!-- Filtros -->
    <div class="filtros mt">
      <div class="campo">
        <label for="busqueda">Buscar</label>
        <input id="busqueda" type="search" v-model="busqueda" placeholder="Nombre o correo...">
      </div>
      <div class="campo">
        <label for="filtroRol">Rol</label>
        <select id="filtroRol" v-model="filtroRol">
          <option value="">Todos</option>
          <option value="usuario">Usuario</option>
          <option value="gestor">Gestor</option>
          <option value="admin">Administrador</option>
        </select>
      </div>
      <div class="campo">
        <label for="filtroEstado">Estado</label>
        <select id="filtroEstado" v-model="filtroEstado">
          <option value="">Todos</option>
          <option value="activos">Activos</option>
          <option value="inactivos">Inactivos</option>
        </select>
      </div>
    </div>

    <div v-if="cargando" class="texto-suave mt">Cargando...</div>

    <table v-else class="tabla mt">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Email</th>
          <th>Rol</th>
          <th>Estado</th>
          <th>Registro</th>
          <th>Último acceso</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="usuariosFiltrados.length === 0">
          <td colspan="7" class="texto-centro texto-suave">
            No hay usuarios que coincidan con los filtros.
          </td>
        </tr>
        <tr v-for="u in usuariosFiltrados" :key="u.id_usuario" :class="{ inactivo: !u.activo }">
          <td><strong>{{ u.nombre }}</strong></td>
          <td>{{ u.email }}</td>
          <td>
            <select
              :value="u.rol"
              @change="cambiarRol(u, $event.target.value)"
              :disabled="u.id_usuario === yo.id"
              class="select-rol">
              <option value="usuario">Usuario</option>
              <option value="gestor">Gestor</option>
              <option value="admin">Admin</option>
            </select>
          </td>
          <td>
            <span :class="['etiqueta', u.activo ? 'exito' : 'error']">
              {{ u.activo ? 'activo' : 'inactivo' }}
            </span>
          </td>
          <td>{{ formatearFecha(u.fecha_registro) }}</td>
          <td>{{ u.ultimo_acceso ? formatearFecha(u.ultimo_acceso) : '—' }}</td>
          <td class="acciones">
            <button
              class="btn btn-pequeno"
              :class="u.activo ? 'btn-secundario' : ''"
              :disabled="u.id_usuario === yo.id"
              @click="alternarActivo(u)">
              {{ u.activo ? 'Desactivar' : 'Activar' }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p class="mt texto-suave" v-if="usuarios.length > 0">
      Mostrando {{ usuariosFiltrados.length }} de {{ usuarios.length }} usuarios.
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../../../api.js';
import { estado, notificar, notificarError } from '../../../store.js';

const usuarios = ref([]);
const cargando = ref(true);
const busqueda = ref('');
const filtroRol = ref('');
const filtroEstado = ref('');

const yo = computed(() => estado.usuario || {});

const usuariosFiltrados = computed(() => {
  const q = busqueda.value.trim().toLowerCase();
  return usuarios.value.filter(u => {
    if (filtroRol.value && u.rol !== filtroRol.value) return false;
    if (filtroEstado.value === 'activos' && !u.activo) return false;
    if (filtroEstado.value === 'inactivos' && u.activo) return false;
    if (q && !(`${u.nombre} ${u.email}`.toLowerCase().includes(q))) return false;
    return true;
  });
});

async function cargar() {
  cargando.value = true;
  try {
    usuarios.value = await api.get('/api/admin/usuarios');
  } catch (err) {
    notificarError(err);
  } finally {
    cargando.value = false;
  }
}

async function cambiarRol(u, nuevoRol) {
  if (nuevoRol === u.rol) return;
  if (!confirm(`¿Cambiar el rol de ${u.nombre} a "${nuevoRol}"?`)) {
    cargar();
    return;
  }
  try {
    await api.put(`/api/admin/usuarios/${u.id_usuario}`, { rol: nuevoRol });
    notificar('Rol actualizado', 'exito');
    cargar();
  } catch (err) {
    notificarError(err);
    cargar();
  }
}

async function alternarActivo(u) {
  const accion = u.activo ? 'desactivar' : 'activar';
  if (!confirm(`¿${accion.charAt(0).toUpperCase() + accion.slice(1)} la cuenta de ${u.nombre}?`)) return;
  try {
    await api.put(`/api/admin/usuarios/${u.id_usuario}`, { activo: !u.activo });
    notificar(u.activo ? 'Cuenta desactivada' : 'Cuenta activada', 'exito');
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
.filtros {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 1rem;
  align-items: end;
}

.select-rol {
  padding: .25rem .5rem;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  font: inherit;
  background: white;
}

tr.inactivo td { opacity: .55; }

.acciones {
  display: flex;
  gap: .35rem;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media (max-width: 700px) {
  .filtros { grid-template-columns: 1fr; }
}
</style>
