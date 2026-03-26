import Link from "next/link";

export default function DejaDepArticle() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Article Header */}
      <div className="bg-blue-600 dark:bg-blue-900 text-white py-12">
        <div className="max-w-3xl mx-auto px-4">
          <Link
            href="/articles"
            className="text-blue-100 hover:text-white mb-4 inline-block"
          >
            ← Volver a artículos
          </Link>
          <h1 className="text-4xl font-bold mb-4">
            Déjà Dup: Tutorial de Copias de Seguridad en Ubuntu
          </h1>
          <p className="text-blue-100">
            Guía completa sobre cómo realizar copias de seguridad automáticas de tu sistema
          </p>
          <p className="text-blue-100">
            Publicado: {new Date("2026-03-05").toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          {/* Introduction */}
          <section className="mb-8">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              Déjà Dup es una herramienta integrada en Ubuntu que permite realizar copias de seguridad
              automáticas de tus datos de forma sencilla. Este tutorial te guiará a través de todos los
              pasos necesarios para configurar y utilizar esta poderosa herramienta.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
              <p className="text-sm text-gray-800 dark:text-gray-100">
                <strong>ℹ️ Información:</strong> Déjà Dup utiliza duplicity en el backend para crear
                copias de seguridad encriptadas.
              </p>
            </div>
          </section>

          {/* What is it */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              ¿Qué es Déjà Dup?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Déjà Dup es una herramienta de copias de seguridad que viene preinstalada en Ubuntu.
              Permite:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
              <li>Realizar copias de seguridad automáticas y periódicas</li>
              <li>Cifrar tus datos para proteger la privacidad</li>
              <li>Almacenar copias localmente o en la nube</li>
              <li>Restaurar archivos individuales o completos</li>
              <li>Excluir carpetas específicas de las copias</li>
            </ul>
          </section>

          {/* Installation */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 1: Instalación
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              En la mayoría de distribuciones Ubuntu recientes, Déjà Dup viene preinstalado. Si no está
              disponible, instálalo mediante:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
              <code>sudo apt install deja-dup</code>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              También necesitarás instalar duplicity:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <code>sudo apt install duplicity</code>
            </div>
          </section>

          {/* Opening */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 2: Abriendo Déjà Dup
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300">
              <li>Abre el Activities (esquina superior izquierda)</li>
              <li>Escribe "Backup" o "Déjà Dup"</li>
              <li>Haz clic en el icono de "Backup" (puede aparecer como "Backups" o "Copias de seguridad")</li>
            </ol>
            <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg mt-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>💡 Consejo:</strong> También puedes acceder desde Configuración del Sistema →
                Copias de Seguridad.
              </p>
            </div>
          </section>

          {/* Configuration */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 3: Configuración Básica
            </h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  A) Seleccionar Ubicación de Almacenamiento
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  En la pantalla principal, haz clic en el botón de configuración o en "Ubicación de
                  almacenamiento":
                </p>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>
                    <strong>Local:</strong> Selecciona una unidad externa USB o disco duro secundario
                  </li>
                  <li>
                    <strong>Google Drive:</strong> Integración directa con Google Drive
                  </li>
                  <li>
                    <strong>Nextcloud:</strong> Para almacenamiento en servidor privado
                  </li>
                  <li>
                    <strong>Amazon S3:</strong> Para almacenamiento en la nube
                  </li>
                  <li>
                    <strong>Microsoft OneDrive:</strong> Sincronización con OneDrive
                  </li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  B) Configurar Contraseña de Cifrado
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Te pedirá una contraseña para cifrar tus copias. Esta contraseña:
                </p>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Debe ser fuerte y memorable</li>
                  <li>• Se usa para encriptar tus datos</li>
                  <li>• Es necesaria para restaurar archivos</li>
                  <li>• Guárdala en un lugar seguro</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  C) Seleccionar Carpetas a Copiar
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Por defecto incluye:
                </p>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>✓ Tu carpeta home (/home/usuario)</li>
                  <li>✓ Documentos, Descargas, Escritorio, etc.</li>
                </ul>
                <p className="text-gray-700 dark:text-gray-300 mt-3">
                  Puedes excluir carpetas específicas en la pestaña "Carpetas para no incluir"
                </p>
              </div>
            </div>
          </section>

          {/* Exclude Folders */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 4: Excluir Carpetas
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Es recomendable excluir algunas carpetas para reducir el tamaño de la copia:
            </p>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg space-y-2 text-gray-700 dark:text-gray-300">
              <p>Carpetas sugeridas a excluir:</p>
              <code>/home/usuario/.cache</code>
              <code>/home/usuario/.local/share/Trash</code>
              <code>/home/usuario/.thumbnails</code>
              <code>/home/usuario/snap (si no usas snap)</code>
              <code>/home/usuario/Descargas (archivos temporales)</code>
            </div>
          </section>

          {/* Automatic Backup */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 5: Configurar Copias Automáticas
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300 mb-4">
              <li>Abre las preferencias de Déjà Dup (menú ≡)</li>
              <li>Ve a la pestaña "Horario"</li>
              <li>Activa "Copia automática" (toggle en ON)</li>
              <li>Selecciona la frecuencia:
                <ul className="list-circle list-inside ml-4 mt-2 space-y-1">
                  <li>Diariamente</li>
                  <li>Semanalmente (recomendado)</li>
                  <li>Mensualmente</li>
                </ul>
              </li>
              <li>Elige la hora para que se ejecute automáticamente</li>
            </ol>
            <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
              <p className="text-sm text-green-800 dark:text-green-200">
                <strong>✓ Recomendación:</strong> Configura copias semanales para equilibrar protección
                y uso de almacenamiento.
              </p>
            </div>
          </section>

          {/* Manual Backup */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 6: Realizar Copia Manual
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300">
              <li>Abre Déjà Dup</li>
              <li>Haz clic en el botón principal (generalmente "Hacer copia" o ⊕)</li>
              <li>La copia comenzará inmediatamente</li>
              <li>Verás una barra de progreso con el tiempo estimado</li>
              <li>Espera a que se complete (puede tardar varios minutos)</li>
            </ol>
          </section>

          {/* Restore Files */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Paso 7: Restaurar Archivos
            </h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300 mb-4">
              <li>Abre Déjà Dup</li>
              <li>Ve a la pestaña "Restaurar" (usualmente representada con una flecha hacia arriba)</li>
              <li>Selecciona la copia de seguridad que deseas restaurar</li>
              <li>Se mostrará una lista de archivos disponibles</li>
              <li>Selecciona los archivos o carpetas a restaurar</li>
              <li>Elige la carpeta de destino para la restauración</li>
              <li>Confirma e ingresa la contraseña de cifrado</li>
              <li>Completa el proceso</li>
            </ol>
            <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>💡 Consejo:</strong> Puedes restaurar en una carpeta diferente para no
                sobrescribir archivos originales.
              </p>
            </div>
          </section>

          {/* Enterprise Use */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              ¿Puede usarse en un Entorno Empresarial?
            </h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-green-600 pl-4 bg-green-50 dark:bg-green-900 p-4 rounded">
                <h3 className="text-lg font-semibold text-green-700 dark:text-green-300 mb-2">
                  ✅ Ventajas Empresariales
                </h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Herramienta integrada por defecto en Ubuntu</li>
                  <li>• Cifrado de datos automático</li>
                  <li>• Complementos con servidores Nextcloud corporativos</li>
                  <li>• Bajo costo (gratuito)</li>
                  <li>• Interfaz simple para usuarios no técnicos</li>
                  <li>• Ideal para pequeñas y medianas empresas</li>
                </ul>
              </div>

              <div className="border-l-4 border-red-600 pl-4 bg-red-50 dark:bg-red-900 p-4 rounded">
                <h3 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-2">
                  ⚠️ Limitaciones Empresariales
                </h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>• Sin gestión centralizada de múltiples equipos</li>
                  <li>• Sin administración de políticas de copia a nivel organizacional</li>
                  <li>• Requiere configuración manual en cada equipo</li>
                  <li>• Limitado para entornos con cientos de usuarios</li>
                  <li>• Sin monitoring centralizado de copias</li>
                  <li>• No tiene características de deduplicación avanzada</li>
                </ul>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Recomendación
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Déjà Dup es ideal para:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Pequeñas empresas (&lt; 50 usuarios)</li>
                  <li>Equipos individuales de desarrolladores</li>
                  <li>Copias locales con almacenamiento Nextcloud privado</li>
                  <li>Usuarios domésticos/SOHO (Small Office, Home Office)</li>
                </ul>
                <p className="text-gray-700 dark:text-gray-300 mt-4">
                  Para empresas más grandes, considerar soluciones empresariales como Bacula, Veeam,
                  o Backblaze.
                </p>
              </div>
            </div>
          </section>

          {/* Advanced Tips */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Consejos Avanzados
            </h2>
            <div className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                  <strong>1. Copias Locales y en la Nube:</strong>
                </p>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Configura dos ubicaciones de almacenamiento: una local (USB externa) para acceso rápido
                  y una en la nube para redundancia.
                </p>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                  <strong>2. Comprobación Regular:</strong>
                </p>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Restaura archivos ocasionalmente para verificar que tus copias funcionan correctamente.
                </p>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                  <strong>3. Retención de Datos:</strong>
                </p>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Configura la política de retención para eliminar copias antiguas automáticamente y
                  ahorrar espacio.
                </p>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-2">
                  <strong>4. Monitoreo del Espacio:</strong>
                </p>
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Verifica regularmente cuánto espacio ocupan tus copias de seguridad.
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Conclusión</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              Déjà Dup es una herramienta poderosa y fácil de usar para proteger tus datos importantes
              en Ubuntu. Su integración nativa, cifrado automático y flexibilidad en ubicaciones de
              almacenamiento la hacen ideal para usuarios que desean una solución simple pero robusta
              de copias de seguridad.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Para entornos empresariales pequeños a medianos con infraestructura Nextcloud, puede ser
              una alternativa económica y efectiva.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
