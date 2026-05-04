// Informe de huella digital del usuario.
// Disponible en JSON (para el panel) y en PDF (para descargar).

const express = require('express');
const PDFDocument = require('pdfkit');

const db = require('../db');
const { requiereAuth } = require('../middleware/auth');
const { calcularNivelRiesgo } = require('../utils');

const router = express.Router();
router.use(requiereAuth);

async function obtenerInforme(idUsuario) {
  const [[stats]] = await db.query(
    `SELECT
       (SELECT COUNT(*) FROM correos_usuario WHERE id_usuario = ?) AS correos,
       (SELECT COUNT(*) FROM cuentas_online WHERE id_usuario = ? AND activa = TRUE) AS cuentas_activas,
       (SELECT COUNT(*) FROM cuentas_online WHERE id_usuario = ? AND activa = FALSE) AS cuentas_cerradas,
       (SELECT COUNT(DISTINCT r.id_brecha)
          FROM resultados_comprobacion r
          JOIN comprobaciones c ON c.id_comprobacion = r.id_comprobacion
          JOIN correos_usuario cu ON cu.id_correo = c.id_correo
          WHERE cu.id_usuario = ?) AS brechas_distintas,
       (SELECT COUNT(*)
          FROM resultados_comprobacion r
          JOIN comprobaciones c ON c.id_comprobacion = r.id_comprobacion
          JOIN correos_usuario cu ON cu.id_correo = c.id_correo
          WHERE cu.id_usuario = ?) AS brechas_total,
       (SELECT COUNT(*) FROM tareas_usuario WHERE id_usuario = ? AND estado = 'pendiente') AS tareas_pendientes,
       (SELECT COUNT(*) FROM tareas_usuario WHERE id_usuario = ? AND estado = 'en_progreso') AS tareas_en_progreso,
       (SELECT COUNT(*) FROM tareas_usuario WHERE id_usuario = ? AND estado = 'completada') AS tareas_completadas`,
    [idUsuario, idUsuario, idUsuario, idUsuario, idUsuario, idUsuario, idUsuario, idUsuario]
  );

  const [gravedades] = await db.query(
    `SELECT r.gravedad, COUNT(*) AS n
     FROM resultados_comprobacion r
     JOIN comprobaciones c ON c.id_comprobacion = r.id_comprobacion
     JOIN correos_usuario cu ON cu.id_correo = c.id_correo
     WHERE cu.id_usuario = ?
     GROUP BY r.gravedad`,
    [idUsuario]
  );

  const [correos] = await db.query(
    `SELECT cu.id_correo, cu.email,
            (SELECT COUNT(DISTINCT r.id_brecha)
               FROM resultados_comprobacion r
               JOIN comprobaciones c ON c.id_comprobacion = r.id_comprobacion
               WHERE c.id_correo = cu.id_correo) AS brechas
     FROM correos_usuario cu
     WHERE cu.id_usuario = ?
     ORDER BY cu.email`,
    [idUsuario]
  );

  const [tareasPendientes] = await db.query(
    `SELECT t.id_tarea, t.tipo, t.descripcion, t.prioridad, t.fecha_creacion
     FROM tareas_usuario t
     WHERE t.id_usuario = ? AND t.estado IN ('pendiente', 'en_progreso')
     ORDER BY FIELD(t.prioridad, 'alta', 'media', 'baja'), t.fecha_creacion DESC
     LIMIT 15`,
    [idUsuario]
  );

  const { puntuacion, nivel } = calcularNivelRiesgo(gravedades, Number(stats.tareas_pendientes));

  return {
    ...stats,
    gravedades,
    correos_lista: correos,
    tareas_pendientes_lista: tareasPendientes,
    puntuacion,
    nivel_riesgo: nivel
  };
}

router.get('/', async (req, res, next) => {
  try {
    const datos = await obtenerInforme(req.session.usuario.id);
    res.json(datos);
  } catch (err) { next(err); }
});

router.get('/pdf', async (req, res, next) => {
  try {
    const datos = await obtenerInforme(req.session.usuario.id);
    const usuario = req.session.usuario;

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="informe-huellacero.pdf"');
    doc.pipe(res);

    // Colores
    const PRIMARIO = '#1e3a8a';
    const SUAVE = '#64748b';

    // Cabecera
    doc.fillColor(PRIMARIO).fontSize(22).font('Helvetica-Bold')
       .text('Informe de huella digital', { align: 'center' });
    doc.fillColor(SUAVE).fontSize(11).font('Helvetica')
       .text(`HUELLACERO - Generado el ${new Date().toLocaleString('es-ES')}`, { align: 'center' });
    doc.moveDown(1.5);

    // Datos del usuario
    doc.fillColor('black').fontSize(11);
    doc.font('Helvetica-Bold').text('Usuario: ', { continued: true })
       .font('Helvetica').text(usuario.nombre);
    doc.font('Helvetica-Bold').text('Email: ', { continued: true })
       .font('Helvetica').text(usuario.email);
    doc.font('Helvetica-Bold').text('Rol: ', { continued: true })
       .font('Helvetica').text(usuario.rol);
    doc.moveDown();

    // Linea separadora
    doc.strokeColor('#e2e8f0').lineWidth(1)
       .moveTo(50, doc.y).lineTo(545, doc.y).stroke();
    doc.moveDown();

    // Resumen general
    doc.fillColor(PRIMARIO).fontSize(15).font('Helvetica-Bold').text('Resumen general');
    doc.moveDown(.5);
    doc.fillColor('black').fontSize(11).font('Helvetica');
    doc.text(`Correos monitorizados: ${datos.correos}`);
    doc.text(`Cuentas online activas: ${datos.cuentas_activas}`);
    doc.text(`Cuentas online cerradas: ${datos.cuentas_cerradas}`);
    doc.text(`Brechas distintas en las que aparece: ${datos.brechas_distintas}`);
    doc.text(`Apariciones totales en brechas: ${datos.brechas_total}`);
    doc.moveDown();

    // Nivel de riesgo
    doc.fillColor(PRIMARIO).fontSize(15).font('Helvetica-Bold').text('Nivel de riesgo');
    doc.moveDown(.5);
    doc.fillColor('black').fontSize(11).font('Helvetica');
    doc.text(`Puntuacion calculada: ${datos.puntuacion}`);
    doc.font('Helvetica-Bold').text(`Nivel: ${datos.nivel_riesgo.toUpperCase()}`);
    doc.font('Helvetica');
    doc.moveDown();

    // Brechas por gravedad
    if (datos.gravedades.length > 0) {
      doc.fillColor(PRIMARIO).fontSize(15).font('Helvetica-Bold').text('Brechas por gravedad');
      doc.moveDown(.5);
      doc.fillColor('black').fontSize(11).font('Helvetica');
      const orden = ['critica', 'alta', 'media', 'baja'];
      const ordenadas = [...datos.gravedades].sort(
        (a, b) => orden.indexOf(a.gravedad) - orden.indexOf(b.gravedad)
      );
      for (const g of ordenadas) {
        doc.text(`- ${g.gravedad}: ${g.n}`);
      }
      doc.moveDown();
    }

    // Correos y sus brechas
    if (datos.correos_lista.length > 0) {
      doc.fillColor(PRIMARIO).fontSize(15).font('Helvetica-Bold').text('Correos vigilados');
      doc.moveDown(.5);
      doc.fillColor('black').fontSize(11).font('Helvetica');
      for (const c of datos.correos_lista) {
        doc.text(`- ${c.email}: ${c.brechas} brecha(s) detectada(s)`);
      }
      doc.moveDown();
    }

    // Tareas pendientes
    doc.fillColor(PRIMARIO).fontSize(15).font('Helvetica-Bold').text('Estado de tareas');
    doc.moveDown(.5);
    doc.fillColor('black').fontSize(11).font('Helvetica');
    doc.text(`Pendientes: ${datos.tareas_pendientes}`);
    doc.text(`En progreso: ${datos.tareas_en_progreso}`);
    doc.text(`Completadas: ${datos.tareas_completadas}`);
    doc.moveDown();

    if (datos.tareas_pendientes_lista.length > 0) {
      doc.fillColor(PRIMARIO).fontSize(13).font('Helvetica-Bold').text('Acciones recomendadas (no completadas)');
      doc.moveDown(.5);
      doc.fillColor('black').fontSize(10).font('Helvetica');
      for (const t of datos.tareas_pendientes_lista) {
        doc.font('Helvetica-Bold').text(`[${t.prioridad}] ${t.tipo}`, { continued: false });
        doc.font('Helvetica').text(t.descripcion, { indent: 15 });
        doc.moveDown(.3);
      }
    }

    // Pie
    doc.moveDown(2);
    doc.fillColor(SUAVE).fontSize(9).font('Helvetica-Oblique')
       .text('Este informe ha sido generado automáticamente por HUELLACERO. Los datos reflejan la huella digital del usuario en el momento de la consulta.', {
         align: 'center'
       });

    doc.end();
  } catch (err) { next(err); }
});

module.exports = router;
