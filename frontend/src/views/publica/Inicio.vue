<template>
  <div class="contenedor">
    <section class="hero">
      <h1>Toma el control de tu huella digital</h1>
      <p class="subtitulo">
        Comprueba si tus correos y cuentas online aparecen en brechas de seguridad
        y recibe un plan de acción claro para reducir tu exposición.
      </p>
      <div class="acciones">
        <router-link to="/registro" class="btn">Crear cuenta gratis</router-link>
        <router-link to="/login" class="btn btn-secundario">Iniciar sesión</router-link>
      </div>
    </section>

    <section class="caracteristicas">
      <div class="tarjeta">
        <h3>Comprobación de brechas</h3>
        <p>Analizamos tus correos contra una base de datos de filtraciones conocidas y te decimos donde han aparecido.</p>
      </div>
      <div class="tarjeta">
        <h3>Plan de acción</h3>
        <p>Cada brecha detectada genera tareas concretas: cambiar contraseñas, activar 2FA, revisar privacidad...</p>
      </div>
      <div class="tarjeta">
        <h3>Informe de huella</h3>
        <p>Visualiza el estado global de tu privacidad y tu nivel de riesgo en un panel sencillo.</p>
      </div>
    </section>

    <section class="info">
      <h2>&iquest;Como funciona?</h2>
      <ol>
        <li>Crea tu cuenta y registra los correos electronicos que quieras vigilar.</li>
        <li>Lanza una comprobación sobre cada correo.</li>
        <li>Revisa los resultados y completa las tareas recomendadas.</li>
        <li>Consulta tu informe para ver tu progreso.</li>
      </ol>
      <p>
        <router-link to="/guias">También puedes leer las guias públicas</router-link>
        sobre seguridad y privacidad sin necesidad de registrarte.
      </p>
    </section>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 3rem 1rem 2rem;
}

.hero h1 {
  font-size: 2.4rem;
  margin-bottom: 1rem;
}

.subtitulo {
  font-size: 1.15rem;
  color: var(--color-texto-suave);
  max-width: 640px;
  margin: 0 auto 1.5rem;
}

.acciones {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.caracteristicas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
  margin: 2rem 0;
}

.info { margin-top: 2rem; }
.info ol { line-height: 1.8; }

@media (max-width: 600px) {
  .hero { padding: 2rem 1rem; }
  .hero h1 { font-size: 1.8rem; }
}
</style>
