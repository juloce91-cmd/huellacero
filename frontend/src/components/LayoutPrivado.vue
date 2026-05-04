<template>
  <div class="layout">
    <aside :class="['sidebar', { abierto: menuAbierto }]">
      <div class="logo-zona">
        <router-link to="/panel" class="logo">HUELLACERO</router-link>
      </div>
      <nav class="menu" @click="menuAbierto = false">
        <router-link to="/panel">Inicio</router-link>
        <router-link to="/panel/correos">Correos</router-link>
        <router-link to="/panel/cuentas">Cuentas online</router-link>
        <router-link to="/panel/comprobaciones">Comprobaciones</router-link>
        <router-link to="/panel/tareas">Tareas</router-link>
        <router-link to="/panel/informe">Informe</router-link>
        <hr />
        <router-link to="/panel/perfil">Mi perfil</router-link>
        <router-link to="/ayuda" target="_blank">Ayuda</router-link>
        <template v-if="esGestor()">
          <hr />
          <p class="seccion">Gestión</p>
          <router-link to="/panel/gestion/servicios">Servicios</router-link>
          <router-link to="/panel/gestion/guias">Guías</router-link>
          <router-link to="/panel/gestion/comprobaciones">Comprobaciones del sistema</router-link>
          <router-link to="/panel/admin/estadisticas">Estadísticas</router-link>
        </template>
        <template v-if="esAdmin()">
          <hr />
          <p class="seccion">Administración</p>
          <router-link to="/panel/admin/usuarios">Usuarios</router-link>
        </template>
      </nav>
    </aside>

    <div class="contenido-principal">
      <header class="topbar">
        <button class="hamburguesa" @click="menuAbierto = !menuAbierto" aria-label="Abrir menú">
          &#9776;
        </button>
        <div class="usuario-info">
          <span class="usuario-nombre">{{ estado.usuario?.nombre }}</span>
          <span class="etiqueta" :class="rolEtiqueta">{{ estado.usuario?.rol }}</span>
        </div>
        <button class="btn btn-secundario btn-pequeno" @click="onCerrarSesion">
          Cerrar sesión
        </button>
      </header>

      <main class="vista">
        <router-view />
      </main>
    </div>

    <div v-if="menuAbierto" class="overlay" @click="menuAbierto = false"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { estado, cerrarSesion, esGestor, esAdmin, notificar, notificarError } from '../store.js';

const router = useRouter();
const menuAbierto = ref(false);

const rolEtiqueta = computed(() => {
  const rol = estado.usuario?.rol;
  if (rol === 'admin') return 'error';
  if (rol === 'gestor') return 'aviso';
  return 'exito';
});

async function onCerrarSesion() {
  try {
    await cerrarSesion();
    notificar('Sesión cerrada', 'exito');
    router.push({ name: 'inicio' });
  } catch (err) {
    notificarError(err);
  }
}
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: var(--color-acento);
  color: white;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  flex-shrink: 0;
}

.logo-zona {
  padding: 1.25rem 1.25rem;
  border-bottom: 1px solid rgba(255,255,255,.12);
}
.logo {
  color: white;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: .04em;
}
.logo:hover { text-decoration: none; }

.menu {
  display: flex;
  flex-direction: column;
  padding: 1rem .5rem;
  gap: .15rem;
  flex: 1;
}

.menu a {
  display: block;
  padding: .55rem 1rem;
  color: rgba(255,255,255,.85);
  border-radius: var(--radio);
  font-size: .95rem;
}
.menu a:hover {
  background: rgba(255,255,255,.08);
  text-decoration: none;
  color: white;
}
.menu a.router-link-exact-active {
  background: rgba(255,255,255,.15);
  color: white;
  font-weight: 500;
}

.menu hr { border: none; border-top: 1px solid rgba(255,255,255,.15); margin: .75rem 0; }
.menu .seccion {
  margin: 0 0 .25rem 1rem;
  font-size: .75rem;
  color: rgba(255,255,255,.55);
  text-transform: uppercase;
  letter-spacing: .07em;
}

.contenido-principal {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  background: white;
  border-bottom: 1px solid var(--color-borde);
  padding: .75rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  position: sticky;
  top: 0;
  z-index: 5;
}

.hamburguesa {
  display: none;
  background: none;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  color: var(--color-texto);
}

.usuario-info {
  display: flex;
  align-items: center;
  gap: .5rem;
  flex: 1;
}
.usuario-nombre { font-weight: 500; }

.vista {
  padding: 1.5rem;
  flex: 1;
  max-width: 1100px;
  width: 100%;
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.4);
  z-index: 9;
  display: none;
}

@media (max-width: 800px) {
  .sidebar {
    position: fixed;
    left: -260px;
    top: 0;
    height: 100vh;
    z-index: 20;
    transition: left .25s ease;
  }
  .sidebar.abierto { left: 0; }
  .hamburguesa { display: block; }
  .overlay { display: block; }
  .layout > .overlay:not([style*="display: none"]) {}
}
</style>
