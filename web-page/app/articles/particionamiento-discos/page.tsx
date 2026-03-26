import Link from "next/link";

export default function ParticionamientoArticle() {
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
            Guía Completa de Particionamiento de Discos
          </h1>
          <p className="text-blue-100">
            Aprende paso a paso cómo crear, modificar y administrar particiones
          </p>
          <p className="text-blue-100">
            Publicado: {new Date("2026-03-01").toLocaleDateString("es-ES", {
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
              El particionamiento de discos es una habilidad fundamental en administración de sistemas.
              Esta guía te enseñará los conceptos básicos y los pasos prácticos para particionar tus
              discos duros de manera segura y efectiva.
            </p>
            <div className="bg-red-50 dark:bg-red-900 p-4 rounded-lg">
              <p className="text-sm text-red-800 dark:text-red-200">
                <strong>⚠️ Advertencia:</strong> El particionamiento puede causar pérdida de datos.
                SIEMPRE realiza una copia de seguridad completa antes de comenzar.
              </p>
            </div>
          </section>

          {/* Conceptos Básicos */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Conceptos Básicos
            </h2>

            <div className="space-y-5">
              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  ¿Qué es una Partición?
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Una partición es una división lógica de un disco duro que el sistema operativo reconoce
                  como una unidad independiente. Un disco puede contener una o más particiones.
                </p>
              </div>

              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Tabla de Particiones (MBR vs GPT)
                </h3>
                <div className="space-y-3 text-gray-700 dark:text-gray-300">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">MBR (Master Boot Record)</p>
                    <ul className="list-disc list-inside ml-2">
                      <li>Sistema legacy más antiguo</li>
                      <li>Soporta máximo 4 particiones primarias</li>
                      <li>Límite de 2TB por partición</li>
                      <li>Aún ampliamente usado en sistemas antiguos</li>
                    </ul>
                  </div>
                  <div className="mt-3">
                    <p className="font-semibold text-gray-900 dark:text-white">GPT (GUID Partition Table)</p>
                    <ul className="list-disc list-inside ml-2">
                      <li>Estándar moderno</li>
                      <li>Soporta más de 4 particiones primarias</li>
                      <li>Sin límite de tamaño</li>
                      <li>Recomendado para nuevas instalaciones</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Tipos de Particiones
                </h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>
                    <strong>Primaria:</strong> Puede contener el sistema operativo de arranque. Máximo 4 en MBR.
                  </li>
                  <li>
                    <strong>Extendida:</strong> Contenedor para particiones lógicas (solo en MBR)
                  </li>
                  <li>
                    <strong>Lógica:</strong> Se crean dentro de una partición extendida. Pueden ser ilimitadas.
                  </li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-600 pl-4">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Sistemas de Archivos Comunes
                </h3>
                <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                  <li>
                    <strong>NTFS:</strong> Windows nativo. Buen soporte en múltiples sistemas.
                  </li>
                  <li>
                    <strong>ext4:</strong> Linux nativo. Estable y bien optimizado.
                  </li>
                  <li>
                    <strong>FAT32:</strong> Compatible con casi todo pero límite de 4GB por archivo.
                  </li>
                  <li>
                    <strong>exFAT:</strong> Versión mejorada de FAT32 para compatibilidad multiplataforma.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Herramientas */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Herramientas para Particionamiento
            </h2>

            <div className="space-y-5">
              <div className="bg-blue-50 dark:bg-blue-900 p-5 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  GParted (Linux/GNOME)
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  La herramienta más popular en Linux.
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Instalar en Ubuntu:
                </p>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm">
                  sudo apt install gparted
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900 p-5 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Windows Disk Management
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Herramienta nativa de Windows. Acceso: presiona Win+X → Administración de discos
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900 p-5 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  fdisk / parted (Terminal Linux)
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Herramientas de línea de comandos para usuarios avanzados.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900 p-5 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  EaseUS Partition Master
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Software gratuito multiplataforma con interfaz gráfica intuitiva.
                </p>
              </div>
            </div>
          </section>

          {/* Guía Paso a Paso - Windows */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Particionamiento en Windows 10/11
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 1: Abrir Administración de Discos
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Presiona Windows + X</li>
                  <li>Selecciona "Administración de discos"</li>
                  <li>O abre el Administrador de dispositivos y navega a Administración → Administración de discos</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 2: Identificar el Disco
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Verás una lista de discos duros instalados. Identifica el disco que deseas particionar,
                  preferiblemente teniendo espacio sin asignar.
                </p>
                <div className="bg-yellow-50 dark:bg-yellow-900 p-3 rounded">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    <strong>Consejo:</strong> Si no tienes espacio sin asignar, deberás reducir una
                    partición existente.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 3: Crear Nueva Partición
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Haz clic derecho en el espacio sin asignar</li>
                  <li>Selecciona "Nuevo volumen simple"</li>
                  <li>Se abrirá el asistente de nuevo volumen</li>
                  <li>Especifica el tamaño de la nueva partición</li>
                  <li>Asigna una letra de unidad (C:, D:, E:, etc.)</li>
                  <li>Elige el sistema de archivos (NTFS recomendado)</li>
                  <li>Dale un nombre a la partición</li>
                  <li>Completa el asistente</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 4: Reducir una Partición Existente
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Si no tienes espacio sin asignar:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Haz clic derecho en la partición a reducir (no en C:)</li>
                  <li>Selecciona "Reducir volumen"</li>
                  <li>Especifica cuanto espacio deseas reducir</li>
                  <li>Confirma la operación</li>
                  <li>Esto creará espacio sin asignar que puedas usar</li>
                </ol>
                <div className="bg-red-50 dark:bg-red-900 p-3 rounded mt-2">
                  <p className="text-sm text-red-800 dark:text-red-200">
                    <strong>⚠️ Advertencia:</strong> No reduzcas la partición C: más allá del 20% de su
                    tamaño. Necesita espacio libre para funcionar correctamente.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Guía Paso a Paso - Linux */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Particionamiento en Linux (GParted)
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 1: Instalar GParted
                </h3>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm mb-3">
                  <code>sudo apt update && sudo apt install gparted</code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 2: Ejecutar GParted
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Abre GParted:</li>
                </ol>
                <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm mb-3">
                  <code>sudo gparted</code>
                </div>
                <p className="text-gray-700 dark:text-gray-300">O búscalo en el menú de aplicaciones.</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 3: Seleccionar Disco
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  En la esquina superior derecha, selecciona el disco que deseas particionar (/dev/sda,
                  /dev/sdb, etc.)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 4: Crear Nueva Partición
                </h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Haz clic derecho en espacio sin asignar</li>
                  <li>Selecciona "Nueva"</li>
                  <li>Especifica el tamaño de la partición</li>
                  <li>Elige el tipo de partición:</li>
                </ol>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                  <li>
                    <strong>Primary:</strong> Para particiones de arranque
                  </li>
                  <li>
                    <strong>Logical:</strong> Para particiones de datos adicionales
                  </li>
                </ul>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300 mt-3">
                  <li>Selecciona el sistema de archivos (ext4 recomendado)</li>
                  <li>Dale etiqueta descriptiva</li>
                  <li>Confirma creación</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Paso 5: Aplicar Cambios
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Importante: hasta que apliques, los cambios aún no se han escrito en disco.
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Verifica que todos tus cambios sean correctos</li>
                  <li>Haz clic en "Edit" → "Apply All Operations"</li>
                  <li>Confirma la advertencia</li>
                  <li>Espera a que se completen las operaciones (puede tomar tiempo)</li>
                </ol>
                <div className="bg-red-50 dark:bg-red-900 p-3 rounded mt-3">
                  <p className="text-sm text-red-800 dark:text-red-200">
                    <strong>⚠️ Crítico:</strong> No apagues la computadora durante este proceso. Tu
                    disco puede quedar irrecuperable.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Mejores Prácticas */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Mejores Prácticas
            </h2>

            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  ✅ ANTES de Particionar
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• Realiza copia de seguridad completa de todos los datos</li>
                  <li>• Desconecta otros dispositivos USB/externos</li>
                  <li>• Asegúrate de tener suficiente batería (laptop)</li>
                  <li>• Cierra todos los programas en ejecución</li>
                </ul>
              </div>

              <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  🎯 DURANTE el Particionamiento
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• Ten la documentación a mano</li>
                  <li>• No interrumpas el proceso</li>
                  <li>• Mantén una ventana de terminal abierta para referencia</li>
                  <li>• Verifica cada paso antes de aplicar cambios</li>
                </ul>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  📋 DESPUÉS de Particionar
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• Formatea las nuevas particiones si es necesario</li>
                  <li>• Asigna puntos de montaje en Linux</li>
                  <li>• Verifica que todas las particiones sean accesibles</li>
                  <li>• Actualiza tu documentación de sistema</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Solución de Problemas Comunes
            </h2>

            <div className="space-y-5">
              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  "No puedo reducir la partición"
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Ejecuta desfragmentación primero (Windows) o utiliza herramientas como Defraggler.
                  Los archivos fragmentados pueden bloquear la reducción.
                </p>
              </div>

              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  "No aparece la nueva partición"
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Puede requerir reinicio del sistema. En Linux, intenta <code>sudo partprobe</code>.
                </p>
              </div>

              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  "Error de permisos en GParted"
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Asegúrate de ejecutar con <code>sudo</code>: <code>sudo gparted</code>
                </p>
              </div>

              <div className="border-l-4 border-red-600 pl-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  "Mi disco es inaccesible después de particionar"
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Posible corrupción de tabla de particiones. Intenta reparación con tools como TestDisk.
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Conclusión</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-3">
              El particionamiento de discos es una habilidad esencial para administración de sistemas.
              Con la información y herramientas adecuadas, puedes gestionar eficientemente tu espacio
              de almacenamiento de forma segura.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              Recuerda: siempre respalda primero, procede con cuidado, y no dudes en consultar
              documentación específica para tu hardware.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
