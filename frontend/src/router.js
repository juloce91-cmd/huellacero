import { createRouter, createWebHistory } from 'vue-router';
import { estado } from './store.js';

import LayoutPublico from './components/LayoutPublico.vue';
import LayoutPrivado from './components/LayoutPrivado.vue';

import Inicio from './views/publica/Inicio.vue';
import Login from './views/publica/Login.vue';
import Registro from './views/publica/Registro.vue';
import Guias from './views/publica/Guias.vue';
import GuiaDetalle from './views/publica/GuiaDetalle.vue';
import Ayuda from './views/publica/Ayuda.vue';

import Dashboard from './views/panel/Dashboard.vue';
import Correos from './views/panel/Correos.vue';
import Cuentas from './views/panel/Cuentas.vue';
import Comprobaciones from './views/panel/Comprobaciones.vue';
import ComprobacionDetalle from './views/panel/ComprobacionDetalle.vue';
import Tareas from './views/panel/Tareas.vue';
import Informe from './views/panel/Informe.vue';
import Perfil from './views/panel/Perfil.vue';

import ServiciosGestion from './views/panel/gestion/ServiciosGestion.vue';
import GuiasGestion from './views/panel/gestion/GuiasGestion.vue';
import ComprobacionesGestion from './views/panel/gestion/ComprobacionesGestion.vue';

import AdminUsuarios from './views/panel/admin/AdminUsuarios.vue';
import AdminEstadisticas from './views/panel/admin/AdminEstadisticas.vue';

const rutas = [
  {
    path: '/',
    component: LayoutPublico,
    children: [
      { path: '', name: 'inicio', component: Inicio },
      { path: 'login', name: 'login', component: Login, meta: { soloInvitados: true } },
      { path: 'registro', name: 'registro', component: Registro, meta: { soloInvitados: true } },
      { path: 'guias', name: 'guias-publicas', component: Guias },
      { path: 'guias/:id', name: 'guia-detalle', component: GuiaDetalle },
      { path: 'ayuda', name: 'ayuda', component: Ayuda }
    ]
  },
  {
    path: '/panel',
    component: LayoutPrivado,
    meta: { requiereAuth: true },
    children: [
      { path: '', name: 'dashboard', component: Dashboard },
      { path: 'correos', name: 'correos', component: Correos },
      { path: 'cuentas', name: 'cuentas', component: Cuentas },
      { path: 'comprobaciones', name: 'comprobaciones', component: Comprobaciones },
      { path: 'comprobaciones/:id', name: 'comprobacion-detalle', component: ComprobacionDetalle },
      { path: 'tareas', name: 'tareas', component: Tareas },
      { path: 'informe', name: 'informe', component: Informe },
      { path: 'perfil', name: 'perfil', component: Perfil },
      { path: 'gestion/servicios', name: 'gestion-servicios', component: ServiciosGestion, meta: { rol: ['admin', 'gestor'] } },
      { path: 'gestion/guias', name: 'gestion-guias', component: GuiasGestion, meta: { rol: ['admin', 'gestor'] } },
      { path: 'gestion/comprobaciones', name: 'gestion-comprobaciones', component: ComprobacionesGestion, meta: { rol: ['admin', 'gestor'] } },
      { path: 'admin/usuarios', name: 'admin-usuarios', component: AdminUsuarios, meta: { rol: ['admin'] } },
      { path: 'admin/estadisticas', name: 'admin-estadisticas', component: AdminEstadisticas, meta: { rol: ['admin', 'gestor'] } }
    ]
  },
  { path: '/:catchAll(.*)', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes: rutas
});

router.beforeEach((to) => {
  if (to.meta.requiereAuth && !estado.usuario) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
  if (to.meta.soloInvitados && estado.usuario) {
    return { name: 'dashboard' };
  }
  if (to.meta.rol && (!estado.usuario || !to.meta.rol.includes(estado.usuario.rol))) {
    return { name: 'dashboard' };
  }
});

export default router;
