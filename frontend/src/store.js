import { reactive } from 'vue';
import api from './api.js';

export const estado = reactive({
  usuario: null,
  cargandoUsuario: true,
  toasts: []
});

let proximoIdToast = 1;

export function notificar(mensaje, tipo = 'info', duracion = 4000) {
  const id = proximoIdToast++;
  estado.toasts.push({ id, mensaje, tipo });
  if (duracion > 0) {
    setTimeout(() => quitarToast(id), duracion);
  }
}

export function notificarError(err) {
  const mensaje = err?.message || 'Error inesperado';
  notificar(mensaje, 'error', 5000);
}

export function quitarToast(id) {
  const i = estado.toasts.findIndex(t => t.id === id);
  if (i !== -1) estado.toasts.splice(i, 1);
}

export async function cargarUsuarioActual() {
  try {
    const data = await api.get('/api/auth/yo');
    estado.usuario = data.usuario;
  } catch (err) {
    estado.usuario = null;
  } finally {
    estado.cargandoUsuario = false;
  }
}

export async function iniciarSesion(email, password) {
  const data = await api.post('/api/auth/login', { email, password });
  estado.usuario = data.usuario;
  return data.usuario;
}

export async function cerrarSesion() {
  try {
    await api.post('/api/auth/logout');
  } finally {
    estado.usuario = null;
  }
}

export function esAdmin() {
  return estado.usuario?.rol === 'admin';
}

export function esGestor() {
  return estado.usuario?.rol === 'gestor' || estado.usuario?.rol === 'admin';
}
