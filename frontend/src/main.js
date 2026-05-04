import { createApp } from 'vue';
import App from './App.vue';
import router from './router.js';
import { cargarUsuarioActual } from './store.js';
import './assets/style.css';

(async () => {
  await cargarUsuarioActual();
  const app = createApp(App);
  app.use(router);
  app.mount('#app');
})();
