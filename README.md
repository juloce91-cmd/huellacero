# HUELLACERO

Aplicación web para que cualquier ciudadano compruebe si sus datos personales
aparecen en brechas de seguridad conocidas y reciba un plan de acción para
reducir su huella digital.

Proyecto fin de ciclo del C.F.G.S. Desarrollo de Aplicaciones Web (DAW_DIST2).
**Autor:** Juan Lozano Ceballos.

## Estructura del repositorio

```
backend/   Servidor Node.js + Express + MySQL (incluye build del frontend en public/)
frontend/  Código fuente de la SPA Vue 3 (Vite). Solo necesario para modificar la UI.
```

## Puesta en marcha en local

1. Crear la base de datos MySQL importando los scripts del archivo de entrega
   (`scripts_sql/01_creacion_huellacero.sql` y `02_insercion_datos.sql`).
2. En la carpeta `backend/`:
   ```
   cp .env.example .env
   npm install
   npm start
   ```
3. Abrir `http://localhost:3000` en el navegador.

Los detalles completos están en la *Guía de instalación* del proyecto.

## Stack

- **Frontend**: Vue 3 + Vite + Vue Router (compilado y servido desde Express).
- **Backend**: Node.js 20 + Express 4 + mysql2.
- **Base de datos**: MySQL 8 con 9 tablas relacionadas y roles diferenciados.
- **Autenticación**: bcryptjs + sesiones con cookies HttpOnly.
- **Pruebas**: Vitest (28 unitarias) + Supertest (8 de integración).
