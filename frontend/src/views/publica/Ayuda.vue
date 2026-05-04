<template>
  <div class="contenedor ayuda">
    <h1>Centro de ayuda</h1>
    <p class="texto-suave">
      Aquí encontrarás respuestas a las dudas más frecuentes y guías paso a paso
      para sacar el máximo partido a HUELLACERO. Si no encuentras lo que buscas,
      contacta con un administrador desde tu perfil.
    </p>

    <!-- Indice -->
    <nav class="indice tarjeta mt-2">
      <h3>Índice</h3>
      <ol>
        <li><a href="#introduccion">¿Qué es HUELLACERO?</a></li>
        <li><a href="#usuarios">Para usuarios registrados</a></li>
        <li><a href="#gestores">Para gestores</a></li>
        <li><a href="#admins">Para administradores</a></li>
        <li><a href="#faq">Preguntas frecuentes</a></li>
        <li><a href="#glosario">Glosario</a></li>
      </ol>
    </nav>

    <!-- Introduccion -->
    <section id="introduccion" class="seccion-ayuda">
      <h2>¿Qué es HUELLACERO?</h2>
      <p>
        HUELLACERO es una aplicación web que te ayuda a comprobar si tus datos
        personales aparecen en brechas de seguridad conocidas y a reducir tu
        huella digital. Funciona en tres pasos:
      </p>
      <ol>
        <li>Registras los correos electrónicos y cuentas online que quieras vigilar.</li>
        <li>Lanzas comprobaciones para ver si esos correos han aparecido en filtraciones.</li>
        <li>Sigues las tareas recomendadas para corregir tu exposición.</li>
      </ol>
      <p>
        En tu informe podrás ver de un vistazo el nivel de riesgo de tu huella
        digital y los pasos que te quedan para mejorarlo.
      </p>
    </section>

    <!-- Usuarios -->
    <section id="usuarios" class="seccion-ayuda">
      <h2>Para usuarios registrados</h2>

      <details>
        <summary>Cómo registrarse y crear una cuenta</summary>
        <p>
          Pulsa <strong>"Registrarse"</strong> en la página de inicio.
          Introduce tu nombre, correo electrónico y una contraseña que cumpla los
          requisitos de seguridad: al menos 8 caracteres con mayúsculas, minúsculas,
          números y un carácter especial. Acepta los términos de uso y pulsa
          <strong>"Crear cuenta"</strong>. Después podrás iniciar sesión inmediatamente.
        </p>
      </details>

      <details>
        <summary>Añadir un correo a vigilar</summary>
        <p>
          Desde tu panel, ve a <strong>"Correos"</strong>. Escribe la dirección
          en el campo <em>Correo electrónico</em> y pulsa <strong>"Añadir"</strong>.
          Puedes añadir tantos correos como quieras: el personal, el del trabajo,
          alias antiguos que aún uses, etc. Cuantos más correos vigiles, más
          completa será tu huella digital.
        </p>
      </details>

      <details>
        <summary>Registrar tus cuentas online</summary>
        <p>
          En la sección <strong>"Cuentas online"</strong> puedes asociar tus
          cuentas en distintos servicios (Facebook, Google, LinkedIn, etc.).
          Selecciona el servicio del desplegable, indica el nombre de usuario que
          tienes en él y pulsa <strong>"Añadir cuenta"</strong>. Si una cuenta ya
          no la usas, márcala como <em>cerrada</em> en lugar de eliminarla, así
          mantienes el historial.
        </p>
      </details>

      <details>
        <summary>Lanzar una comprobación de brechas</summary>
        <p>
          En <strong>"Comprobaciones"</strong>, selecciona uno de tus correos en
          el desplegable y pulsa <strong>"Comprobar"</strong>. El sistema buscará
          coincidencias con las brechas conocidas y te llevará al detalle del
          resultado. Si se detectan brechas, se generarán automáticamente tareas
          recomendadas para corregir tu exposición.
        </p>
      </details>

      <details>
        <summary>Interpretar los resultados</summary>
        <p>
          Cada brecha detectada incluye:
        </p>
        <ul>
          <li><strong>Nombre y fecha de la brecha</strong>: identifica el incidente.</li>
          <li><strong>Datos expuestos</strong>: qué información tuya quedó al descubierto.</li>
          <li>
            <strong>Gravedad</strong>: la calculamos a partir del tipo de datos.
            <span class="etiqueta gravedad-critica">Crítica</span> si se filtraron contraseñas en claro,
            <span class="etiqueta gravedad-alta">Alta</span> si fueron contraseñas cifradas,
            <span class="etiqueta gravedad-media">Media</span> para datos personales (teléfono, ubicación)
            y <span class="etiqueta gravedad-baja">Baja</span> en el resto.
          </li>
        </ul>
      </details>

      <details>
        <summary>Gestionar tus tareas</summary>
        <p>
          En <strong>"Tareas"</strong> verás las acciones recomendadas
          (cambiar contraseñas, activar 2FA, revisar privacidad, etc.). Filtra
          por estado y prioridad. Cuando empieces a trabajar en una pulsa
          <strong>"Marcar en progreso"</strong> y, cuando la termines,
          <strong>"Marcar completada"</strong>. Tu informe se actualiza al
          instante para reflejar el progreso.
        </p>
      </details>

      <details>
        <summary>Ver el informe de huella digital</summary>
        <p>
          Tu informe muestra cifras agregadas (correos, cuentas, brechas, tareas),
          un nivel de riesgo calculado (bajo, medio, alto o crítico) y un detalle
          por gravedad. Puedes <strong>descargar el informe en PDF</strong> con
          el botón de la parte superior derecha.
        </p>
      </details>

      <details>
        <summary>Cambiar tu contraseña</summary>
        <p>
          En <strong>"Mi perfil"</strong>, en la sección de cambio de contraseña,
          introduce tu contraseña actual y la nueva (que debe cumplir los
          requisitos de seguridad). Si no recuerdas la actual, contacta con un
          administrador para que reinicie tu cuenta.
        </p>
      </details>

      <details>
        <summary>Eliminar tu cuenta</summary>
        <p>
          En la zona inferior de <strong>"Mi perfil"</strong> tienes el botón
          <strong>"Eliminar mi cuenta"</strong>. Se te pedirá confirmación dos
          veces. Al hacerlo, se eliminarán todos tus correos vigilados, cuentas
          online, comprobaciones y tareas. Esta acción es irreversible.
        </p>
      </details>
    </section>

    <!-- Gestores -->
    <section id="gestores" class="seccion-ayuda">
      <h2>Para gestores</h2>
      <p class="texto-suave">
        Los gestores mantienen el catálogo de servicios y guías y revisan la
        actividad del sistema. Verás estas opciones bajo el epígrafe
        <strong>"Gestión"</strong> de tu menú lateral.
      </p>

      <details>
        <summary>Mantener el catálogo de servicios</summary>
        <p>
          En <strong>Gestión &rarr; Servicios</strong> puedes añadir, editar y
          eliminar los servicios online disponibles para los usuarios. Cada
          servicio requiere un nombre, una categoría y opcionalmente una URL y
          una descripción. <strong>No se puede eliminar un servicio si hay
          cuentas de usuario asociadas a él</strong>; primero deben moverse o
          desasociarse.
        </p>
      </details>

      <details>
        <summary>Publicar y editar guías</summary>
        <p>
          En <strong>Gestión &rarr; Guías</strong> creas el contenido educativo
          que verán los usuarios. Cada guía tiene título, categoría y contenido
          (separa los párrafos con saltos de línea). Marca la guía como
          <em>activa</em> para que aparezca en la zona pública, o como
          <em>inactiva</em> mientras la preparas. Puedes editar o eliminar
          cualquier guía existente.
        </p>
      </details>

      <details>
        <summary>Revisar comprobaciones del sistema</summary>
        <p>
          <strong>Gestión &rarr; Comprobaciones del sistema</strong> muestra las
          últimas 200 comprobaciones realizadas en HUELLACERO, con el correo
          analizado, el usuario que la lanzó y el número de brechas detectadas.
          Puedes buscar por correo o por nombre de usuario. Pulsa
          <strong>"Ver detalle"</strong> para inspeccionar una comprobación
          concreta.
        </p>
      </details>

      <details>
        <summary>Consultar estadísticas globales</summary>
        <p>
          En <strong>Gestión &rarr; Estadísticas</strong> verás el uso global de
          la plataforma: usuarios, correos, cuentas, comprobaciones, brechas más
          detectadas y registros por mes. Es la mejor forma de detectar
          tendencias en la actividad de los usuarios.
        </p>
      </details>
    </section>

    <!-- Administradores -->
    <section id="admins" class="seccion-ayuda">
      <h2>Para administradores</h2>
      <p class="texto-suave">
        Además de las opciones de gestor, los administradores controlan los
        usuarios del sistema. Estas opciones están bajo
        <strong>"Administración"</strong> en el menú lateral.
      </p>

      <details>
        <summary>Gestionar usuarios y roles</summary>
        <p>
          En <strong>Administración &rarr; Usuarios</strong> verás todos los
          usuarios registrados. Puedes filtrar por nombre/correo, rol o estado.
          Para cambiar el rol de un usuario, usa el desplegable de su fila;
          se te pedirá confirmación.
        </p>
        <p>
          Por seguridad, no puedes cambiar tu propio rol ni desactivar tu propia
          cuenta. Si necesitas degradar tu cuenta, primero promociona a otro
          usuario a administrador para que lo haga él.
        </p>
      </details>

      <details>
        <summary>Activar y desactivar cuentas</summary>
        <p>
          El botón <strong>"Desactivar"</strong> de cada fila bloquea el inicio
          de sesión de ese usuario sin borrar sus datos. Útil para usuarios
          temporales o sospechosos. Para reactivar, pulsa
          <strong>"Activar"</strong>. La acción se puede revertir en cualquier
          momento.
        </p>
      </details>
    </section>

    <!-- FAQ -->
    <section id="faq" class="seccion-ayuda">
      <h2>Preguntas frecuentes</h2>

      <details>
        <summary>¿Cómo detecta HUELLACERO las brechas?</summary>
        <p>
          Las comprobaciones se ejecutan contra nuestra base de datos local de
          brechas conocidas (LinkedIn 2021, Facebook 2019, Adobe 2013,
          Dropbox 2012, Collection #1 y Canva 2019). En el futuro está
          previsto integrar fuentes externas adicionales como Have I Been Pwned
          para ampliar la cobertura.
        </p>
      </details>

      <details>
        <summary>¿Mis datos están seguros?</summary>
        <p>
          Sí. HUELLACERO aplica las medidas de seguridad habituales en una
          aplicación web profesional: las contraseñas se almacenan cifradas y no
          son recuperables ni siquiera por el equipo de la aplicación, las
          sesiones son privadas y solo tú puedes ver tu propia información.
          Cumplimos con el RGPD y la legislación europea de protección de datos.
        </p>
      </details>

      <details>
        <summary>¿Puedo recuperar mi cuenta tras eliminarla?</summary>
        <p>
          No. Al eliminar tu cuenta, todos tus datos asociados (correos,
          cuentas, comprobaciones y tareas) se borran de forma permanente.
          Si quieres dejar de usar el servicio temporalmente, contacta con un
          administrador para que desactive tu cuenta.
        </p>
      </details>

      <details>
        <summary>¿Por qué algunos correos no detectan ninguna brecha?</summary>
        <p>
          Significa que ese correo no aparece en ninguna de las brechas
          registradas. Es buena señal, pero no garantiza que tus datos estén a
          salvo: las brechas que aún no se han hecho públicas no se pueden
          comprobar. Repite la comprobación cada cierto tiempo para detectar
          nuevas filtraciones.
        </p>
      </details>

      <details>
        <summary>¿Qué hago si veo un correo o cuenta que no es mío?</summary>
        <p>
          No debería ocurrir, ya que solo puedes ver tus propios datos. Si
          detectas algo extraño, cierra sesión, cambia inmediatamente tu
          contraseña y contacta con un administrador.
        </p>
      </details>
    </section>

    <!-- Glosario -->
    <section id="glosario" class="seccion-ayuda">
      <h2>Glosario</h2>
      <dl>
        <dt>Brecha de datos</dt>
        <dd>
          Incidente en el que datos personales son robados o expuestos sin
          autorización, normalmente como resultado de un ciberataque o un fallo
          de seguridad de un servicio.
        </dd>

        <dt>Verificación en dos pasos (2FA)</dt>
        <dd>
          Capa adicional de seguridad que pide un segundo factor (un código en
          el móvil, una aplicación o una llave física) además de la contraseña.
        </dd>

        <dt>Hash de contraseña</dt>
        <dd>
          Resultado de aplicar a la contraseña una función criptográfica
          irreversible (como bcrypt). Permite verificar la contraseña sin
          almacenarla en claro.
        </dd>

        <dt>RGPD</dt>
        <dd>
          Reglamento General de Protección de Datos de la Unión Europea. Te da
          derecho a acceder, rectificar, suprimir, limitar y portar tus datos
          personales ante cualquier empresa que los maneje.
        </dd>

        <dt>Huella digital</dt>
        <dd>
          Conjunto de información sobre ti que está disponible en Internet:
          correos, cuentas, datos personales filtrados, etc.
        </dd>
      </dl>
    </section>

    <p class="mt-2 texto-suave texto-centro">
      ¿Sigues con dudas? Contacta con un administrador a través de tu perfil.
    </p>
  </div>
</template>

<style scoped>
.ayuda { max-width: 820px; }

.indice ol { margin: 0; padding-left: 1.25rem; }
.indice li { margin: .25rem 0; }

.seccion-ayuda {
  margin-top: 2.5rem;
  scroll-margin-top: 80px;
}

.seccion-ayuda h2 {
  border-bottom: 2px solid var(--color-borde);
  padding-bottom: .35rem;
  margin-bottom: 1rem;
}

.seccion-ayuda details {
  background: white;
  border: 1px solid var(--color-borde);
  border-radius: var(--radio);
  padding: .75rem 1rem;
  margin-bottom: .5rem;
}

.seccion-ayuda details[open] {
  box-shadow: var(--sombra);
}

.seccion-ayuda summary {
  cursor: pointer;
  font-weight: 600;
  color: var(--color-acento);
  padding: .25rem 0;
  user-select: none;
}

.seccion-ayuda summary:hover {
  color: var(--color-primario);
}

.seccion-ayuda details[open] summary {
  margin-bottom: .5rem;
  padding-bottom: .5rem;
  border-bottom: 1px solid var(--color-borde);
}

.seccion-ayuda details p,
.seccion-ayuda details ul,
.seccion-ayuda details ol {
  margin: .5rem 0;
  line-height: 1.65;
}

dl dt {
  font-weight: 600;
  color: var(--color-acento);
  margin-top: 1rem;
}

dl dd {
  margin-left: 0;
  line-height: 1.6;
}
</style>
