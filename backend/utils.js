// Funciones auxiliares utilizadas por las rutas.

const crypto = require('crypto');

function sinTildes(s) {
  if (!s) return '';
  return s.toLowerCase()
    .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i')
    .replace(/ó/g, 'o').replace(/ú/g, 'u').replace(/ü/g, 'u')
    .replace(/ñ/g, 'n');
}

function calcularGravedad(datosFiltrados) {
  const datos = sinTildes(datosFiltrados);
  if (datos.includes('contrasena') && !datos.includes('hashe') && !datos.includes('cifrad')) {
    return 'critica';
  }
  if (datos.includes('contrasena')) {
    return 'alta';
  }
  if (datos.includes('telefono') || datos.includes('ubicacion')) {
    return 'media';
  }
  return 'baja';
}

function tareasParaResultado(gravedad, correo, brecha) {
  const tareas = [];
  if (gravedad === 'critica') {
    tareas.push(['cambiar_contraseña', `Cambia la contraseña en los servicios asociados a ${correo} (brecha: ${brecha})`, 'alta']);
    tareas.push(['activar_2fa', `Activa la verificación en dos pasos en los servicios afectados por ${brecha}`, 'alta']);
  } else if (gravedad === 'alta') {
    tareas.push(['cambiar_contraseña', `Cambia la contraseña en los servicios asociados a ${correo} (brecha: ${brecha})`, 'alta']);
  } else {
    tareas.push(['revisar_privacidad', `Revisa la configuración de privacidad en los servicios relacionados con ${brecha}`, 'media']);
  }
  return tareas;
}

function brechaAfectaCorreo(email, idBrecha) {
  const h = crypto.createHash('md5').update(`${email}|${idBrecha}`).digest('hex');
  return parseInt(h[0], 16) < 8;
}

function calcularNivelRiesgo(gravedades, tareasPendientes) {
  const pesos = { critica: 4, alta: 3, media: 2, baja: 1 };
  let puntuacion = 0;
  for (const g of gravedades) {
    puntuacion += (pesos[g.gravedad] || 0) * g.n;
  }
  puntuacion += (tareasPendientes || 0) * 0.5;
  let nivel = 'bajo';
  if (puntuacion >= 15) nivel = 'critico';
  else if (puntuacion >= 8) nivel = 'alto';
  else if (puntuacion >= 3) nivel = 'medio';
  return { puntuacion: Math.round(puntuacion * 10) / 10, nivel };
}

function passwordCumpleRequisitos(password) {
  if (typeof password !== 'string') return false;
  if (password.length < 8 || password.length > 128) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[^A-Za-z0-9]/.test(password)) return false;
  return true;
}

module.exports = {
  sinTildes,
  calcularGravedad,
  tareasParaResultado,
  brechaAfectaCorreo,
  calcularNivelRiesgo,
  passwordCumpleRequisitos
};
