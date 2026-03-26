import Link from "next/link";

export default function Home() {
  const featuredArticles = [
    {
      id: 1,
      title: "Herramientas Piriform: Guía Completa de CCleaner, Defraggler, Recuva y Speccy",
      excerpt: "Aprende a utilizar las cuatro herramientas principales de Piriform propiedad de Avast. Tutoriales paso a paso y alternativas disponibles.",
      slug: "herramientas-piriform",
      date: "2026-03-15",
    },
    {
      id: 2,
      title: "Análisis de Software de Evaluación de Sistemas: Everest, Aida64, UserBenchMark y GeekBench",
      excerpt: "Comparativa detallada de los principales software de análisis de hardware. Pros y contras de cada herramienta.",
      slug: "analisis-software-sistemas",
      date: "2026-03-10",
    },
    {
      id: 3,
      title: "Déjà Dup: Tutorial de Copias de Seguridad en Ubuntu",
      excerpt: "Guía completa sobre cómo utilizar Déjà Dup en Ubuntu para realizar copias de seguridad del sistema.",
      slug: "deja-dup-tutorial",
      date: "2026-03-05",
    },
    {
      id: 4,
      title: "Guía Completa de Particionamiento de Discos",
      excerpt: "Aprende paso a paso cómo crear, modificar y administrar particiones en tus discos duros.",
      slug: "particionamiento-discos",
      date: "2026-03-01",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="bg-blue-600 dark:bg-blue-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Bienvenido a Tech News</h1>
          <p className="text-xl text-blue-100">
            Tu portal de referencia para tutoriales, análisis de herramientas y guías de informática
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Featured Articles */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Artículos Destacados
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden hover:scale-105 transform duration-300"
              >
                <div className="p-6">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {new Date(article.date).toLocaleDateString("es-ES")}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {article.excerpt}
                  </p>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    Leer más →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-blue-600 dark:bg-blue-900 text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">¿Tienes preguntas?</h2>
          <p className="mb-6 text-blue-100">
            Contacta con nosotros para obtener más información o sugerencias
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white dark:bg-gray-200 text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-blue-100 transition"
          >
            Ir a Contacto
          </Link>
        </section>

        {/* About Section */}
        <section className="mt-16 bg-white dark:bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Sobre Tech News
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Tech News es un portal educativo dedicado a proporcionar información detallada, tutoriales
            prácticos y análisis exhaustivos sobre herramientas de sistemas, optimización y mantenimiento
            de equipos informáticos.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Nuestro objetivo es ayudarte a sacar el máximo provecho de tus equipos mediante guías paso
            a paso, comparativas de herramientas y mejores prácticas en informática.
          </p>
        </section>
      </div>
    </div>
  );
}
