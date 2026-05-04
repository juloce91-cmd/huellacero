<template>
  <div class="toasts">
    <div v-for="t in estado.toasts" :key="t.id" :class="['toast', 'toast-' + t.tipo]">
      <span>{{ t.mensaje }}</span>
      <button class="cerrar" @click="quitarToast(t.id)" aria-label="Cerrar">&times;</button>
    </div>
  </div>
</template>

<script setup>
import { estado, quitarToast } from '../store.js';
</script>

<style scoped>
.toasts {
  position: fixed;
  top: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column;
  gap: .5rem;
  z-index: 1000;
  max-width: 400px;
}

.toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .75rem 1rem;
  border-radius: var(--radio);
  background: white;
  box-shadow: var(--sombra-fuerte);
  border-left: 4px solid var(--color-primario);
  font-size: .95rem;
  animation: aparece .2s ease-out;
}

.toast-error { border-left-color: var(--color-error); }
.toast-exito { border-left-color: var(--color-exito); }
.toast-aviso { border-left-color: var(--color-aviso); }

.cerrar {
  border: none;
  background: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--color-texto-suave);
  padding: 0 .25rem;
}
.cerrar:hover { color: var(--color-texto); }

@keyframes aparece {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
</style>
