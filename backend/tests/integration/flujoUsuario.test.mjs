import { describe, test, expect, afterAll } from 'vitest';
import request from 'supertest';
import 'dotenv/config';

import appModule from '../../server.js';
import dbModule from '../../db.js';

const app = appModule.default || appModule;
const db = dbModule.default || dbModule;

const emailUsuario = `test_flujo_${Date.now()}@huellacero-test.es`;

describe('Flujo completo de usuario', () => {
  const cliente = request.agent(app);

  test('1) registro de un usuario nuevo', async () => {
    const r = await cliente.post('/api/auth/registro').send({
      nombre: 'Usuario Prueba',
      email: emailUsuario,
      password: 'Prueba1!'
    });
    expect(r.status).toBe(201);
    expect(r.body.ok).toBe(true);
    expect(r.body.idUsuario).toBeGreaterThan(0);
  });

  test('2) login con las credenciales recien creadas', async () => {
    const r = await cliente.post('/api/auth/login').send({
      email: emailUsuario,
      password: 'Prueba1!'
    });
    expect(r.status).toBe(200);
    expect(r.body.usuario.email).toBe(emailUsuario);
    expect(r.body.usuario.rol).toBe('usuario');
  });

  test('3) añadir un correo a vigilar', async () => {
    const r = await cliente.post('/api/correos').send({
      email: 'mi_email_personal@gmail.com'
    });
    expect(r.status).toBe(201);
    expect(r.body.email).toBe('mi_email_personal@gmail.com');
  });

  test('4) lanzar una comprobacion sobre el correo', async () => {
    const correos = await cliente.get('/api/correos');
    const idCorreo = correos.body[0].id_correo;

    const r = await cliente.post('/api/comprobaciones').send({ id_correo: idCorreo });
    expect(r.status).toBe(201);
    expect(r.body.id_comprobacion).toBeGreaterThan(0);
    expect(typeof r.body.num_brechas).toBe('number');
    expect(typeof r.body.num_tareas_generadas).toBe('number');
  });

  test('5) las tareas generadas son visibles en /api/tareas', async () => {
    const r = await cliente.get('/api/tareas');
    expect(r.status).toBe(200);
    expect(Array.isArray(r.body)).toBe(true);
    if (r.body.length > 0) {
      const tarea = r.body[0];
      expect(tarea).toHaveProperty('id_tarea');
      expect(['pendiente', 'en_progreso', 'completada']).toContain(tarea.estado);
    }
  });

  test('6) el informe refleja los datos del usuario', async () => {
    const r = await cliente.get('/api/informe');
    expect(r.status).toBe(200);
    expect(r.body.correos).toBe(1);
    expect(['bajo', 'medio', 'alto', 'critico']).toContain(r.body.nivel_riesgo);
  });

  test('7) un usuario sin rol gestor no puede crear servicios', async () => {
    const r = await cliente.post('/api/servicios').send({
      nombre: 'X', categoria: 'Y'
    });
    expect(r.status).toBe(403);
  });

  test('8) logout y posterior /api/auth/yo devuelve null', async () => {
    const rOut = await cliente.post('/api/auth/logout');
    expect(rOut.status).toBe(200);

    const rYo = await cliente.get('/api/auth/yo');
    expect(rYo.status).toBe(200);
    expect(rYo.body.usuario).toBeNull();
  });
});

// Limpieza: borramos el usuario de prueba al finalizar para no ensuciar la BD.
afterAll(async () => {
  await db.query('DELETE FROM usuarios WHERE email = ?', [emailUsuario]);
  await db.end();
});
