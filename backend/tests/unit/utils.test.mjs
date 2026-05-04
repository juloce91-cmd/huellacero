import { describe, test, expect } from 'vitest';
import {
  sinTildes,
  calcularGravedad,
  tareasParaResultado,
  brechaAfectaCorreo,
  calcularNivelRiesgo,
  passwordCumpleRequisitos
} from '../../utils.js';

describe('sinTildes', () => {
  test('quita tildes y pasa a minusculas', () => {
    expect(sinTildes('Crítica')).toBe('critica');
    expect(sinTildes('CONTRASEÑA')).toBe('contrasena');
    expect(sinTildes('Información de Última hora')).toBe('informacion de ultima hora');
  });

  test('devuelve cadena vacia para null o undefined', () => {
    expect(sinTildes(null)).toBe('');
    expect(sinTildes(undefined)).toBe('');
  });
});

describe('calcularGravedad', () => {
  test('contraseña en claro -> critica', () => {
    expect(calcularGravedad('email, contraseña')).toBe('critica');
  });

  test('contraseña hasheada -> alta', () => {
    expect(calcularGravedad('email, nombre, contraseña hasheada')).toBe('alta');
  });

  test('contraseña cifrada -> alta', () => {
    expect(calcularGravedad('email, contraseña cifrada')).toBe('alta');
  });

  test('telefono o ubicacion (sin contraseña) -> media', () => {
    expect(calcularGravedad('email, telefono, nombre')).toBe('media');
    expect(calcularGravedad('email, nombre, ubicacion')).toBe('media');
  });

  test('solo email/nombre -> baja', () => {
    expect(calcularGravedad('email, nombre, empleo')).toBe('baja');
  });

  test('acepta texto con o sin tildes (robusto)', () => {
    expect(calcularGravedad('email, teléfono, ubicación')).toBe('media');
    expect(calcularGravedad('email, contraseña')).toBe('critica');
  });
});

describe('tareasParaResultado', () => {
  test('gravedad critica genera 2 tareas (cambiar contraseña + 2FA)', () => {
    const tareas = tareasParaResultado('critica', 'test@correo.es', 'Brecha X');
    expect(tareas).toHaveLength(2);
    expect(tareas[0][0]).toBe('cambiar_contraseña');
    expect(tareas[1][0]).toBe('activar_2fa');
    expect(tareas[0][2]).toBe('alta'); // prioridad
  });

  test('gravedad alta genera 1 tarea de cambiar contraseña', () => {
    const tareas = tareasParaResultado('alta', 'test@correo.es', 'Brecha Y');
    expect(tareas).toHaveLength(1);
    expect(tareas[0][0]).toBe('cambiar_contraseña');
  });

  test('gravedad media genera tarea de revisar privacidad', () => {
    const tareas = tareasParaResultado('media', 'test@correo.es', 'Brecha Z');
    expect(tareas).toHaveLength(1);
    expect(tareas[0][0]).toBe('revisar_privacidad');
    expect(tareas[0][2]).toBe('media'); // prioridad
  });

  test('la descripcion incluye el correo y el nombre de la brecha', () => {
    const [tarea] = tareasParaResultado('alta', 'pepe@x.es', 'LinkedIn 2021');
    expect(tarea[1]).toContain('pepe@x.es');
    expect(tarea[1]).toContain('LinkedIn 2021');
  });
});

describe('brechaAfectaCorreo', () => {
  test('es deterministica: misma entrada da siempre el mismo resultado', () => {
    const r1 = brechaAfectaCorreo('test@correo.es', 1);
    const r2 = brechaAfectaCorreo('test@correo.es', 1);
    const r3 = brechaAfectaCorreo('test@correo.es', 1);
    expect(r1).toBe(r2);
    expect(r2).toBe(r3);
  });

  test('devuelve booleano', () => {
    const r = brechaAfectaCorreo('test@correo.es', 1);
    expect(typeof r).toBe('boolean');
  });

  test('emails distintos pueden dar resultados distintos', () => {
    // Buscamos al menos un par que difiera para confirmar que no es constante.
    const resultados = new Set();
    for (let i = 0; i < 20; i++) {
      resultados.add(brechaAfectaCorreo(`prueba${i}@x.es`, 1));
    }
    expect(resultados.size).toBe(2); // contiene true y false
  });
});

describe('calcularNivelRiesgo', () => {
  test('sin brechas y sin tareas -> nivel bajo', () => {
    const r = calcularNivelRiesgo([], 0);
    expect(r.nivel).toBe('bajo');
    expect(r.puntuacion).toBe(0);
  });

  test('una brecha media + 0 tareas -> bajo (puntuacion 2)', () => {
    const r = calcularNivelRiesgo([{ gravedad: 'media', n: 1 }], 0);
    expect(r.puntuacion).toBe(2);
    expect(r.nivel).toBe('bajo');
  });

  test('puntuacion 3 -> nivel medio', () => {
    const r = calcularNivelRiesgo([{ gravedad: 'alta', n: 1 }], 0);
    expect(r.puntuacion).toBe(3);
    expect(r.nivel).toBe('medio');
  });

  test('puntuacion 8 o mas -> nivel alto', () => {
    const r = calcularNivelRiesgo([{ gravedad: 'critica', n: 2 }], 0);
    expect(r.puntuacion).toBe(8);
    expect(r.nivel).toBe('alto');
  });

  test('puntuacion 15 o mas -> nivel critico', () => {
    const r = calcularNivelRiesgo([{ gravedad: 'critica', n: 4 }], 0);
    expect(r.puntuacion).toBe(16);
    expect(r.nivel).toBe('critico');
  });

  test('las tareas pendientes incrementan la puntuacion (+0.5 cada una)', () => {
    const r = calcularNivelRiesgo([], 6);
    expect(r.puntuacion).toBe(3);
    expect(r.nivel).toBe('medio');
  });
});

describe('passwordCumpleRequisitos', () => {
  test('rechaza contraseñas demasiado cortas', () => {
    expect(passwordCumpleRequisitos('Aa1!aaa')).toBe(false); // 7 caracteres
  });

  test('rechaza contraseña sin mayuscula', () => {
    expect(passwordCumpleRequisitos('abcdef1!')).toBe(false);
  });

  test('rechaza contraseña sin minuscula', () => {
    expect(passwordCumpleRequisitos('ABCDEF1!')).toBe(false);
  });

  test('rechaza contraseña sin numero', () => {
    expect(passwordCumpleRequisitos('Abcdefgh!')).toBe(false);
  });

  test('rechaza contraseña sin caracter especial', () => {
    expect(passwordCumpleRequisitos('Abcdefg1')).toBe(false);
  });

  test('acepta contraseña valida', () => {
    expect(passwordCumpleRequisitos('Abcdef1!')).toBe(true);
    expect(passwordCumpleRequisitos('Admin_2026!')).toBe(true);
  });

  test('rechaza valores no string', () => {
    expect(passwordCumpleRequisitos(null)).toBe(false);
    expect(passwordCumpleRequisitos(undefined)).toBe(false);
    expect(passwordCumpleRequisitos(12345678)).toBe(false);
  });
});
