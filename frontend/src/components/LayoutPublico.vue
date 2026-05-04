<template>
  <div class="publico">
    <header class="cabecera">
      <div class="cabecera-contenido">
        <router-link to="/" class="logo">HUELLACERO</router-link>
        <nav>
          <router-link to="/">Inicio</router-link>
          <router-link to="/guias">Guías</router-link>
          <router-link to="/ayuda">Ayuda</router-link>
          <template v-if="!estado.usuario">
            <router-link to="/login">Iniciar sesión</router-link>
            <router-link to="/registro" class="btn btn-pequeno">Registrarse</router-link>
          </template>
          <template v-else>
            <router-link to="/panel" class="btn btn-pequeno">Mi panel</router-link>
          </template>
        </nav>
      </div>
    </header>

    <main>
      <router-view />
    </main>

    <footer class="pie">
      <div class="pie-contenido">
        <span>&copy; 2026 HUELLACERO</span>
        <span class="texto-suave">Cumple con RGPD, LOPDGDD y LSSI-CE</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { estado } from '../store.js';
</script>

<style scoped>
.publico {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.cabecera {
  background: white;
  border-bottom: 1px solid var(--color-borde);
  position: sticky;
  top: 0;
  z-index: 10;
}

.cabecera-contenido {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.logo {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-acento);
  letter-spacing: .04em;
}
.logo:hover { text-decoration: none; }

nav {
  display: flex;
  gap: 1.25rem;
  align-items: center;
}

nav a:not(.btn) {
  color: var(--color-texto);
  font-size: .95rem;
}

nav a.router-link-exact-active:not(.btn) {
  color: var(--color-primario);
  font-weight: 600;
}

main { flex: 1; }

.pie {
  background: white;
  border-top: 1px solid var(--color-borde);
  margin-top: 2rem;
}

.pie-contenido {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: .9rem;
  flex-wrap: wrap;
  gap: .5rem;
}

@media (max-width: 600px) {
  nav { gap: .75rem; flex-wrap: wrap; justify-content: flex-end; }
  nav a { font-size: .9rem; }
  .logo { font-size: 1.1rem; }
}
</style>
