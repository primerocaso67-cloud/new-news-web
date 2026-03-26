import Link from "next/link";

export default function Articles() {
  const articles = [
    {
      id: 1,
      title: "Herramientas Piriform: Guía Completa de CCleaner, Defraggler, Recuva y Speccy",
      excerpt: "Aprende a utilizar las cuatro herramientas principales de Piriform propiedad de Avast. Tutoriales paso a paso y alternativas disponibles.",
      slug: "herramientas-piriform",
      date: "2026-03-15",
      category: "Tutoriales",
    },
    {
      id: 2,
      title: "Análisis de Software de Evaluación de Sistemas: Everest, Aida64, UserBenchMark y GeekBench",
      excerpt: "Comparativa detallada de los principales software de análisis de hardware. Pros y contras de cada herramienta.",
      slug: "analisis-software-sistemas",
      date: "2026-03-10",
      category: "Análisis",
    },
    {
      id: 3,
      title: "Déjà Dup: Tutorial de Copias de Seguridad en Ubuntu",
      excerpt: "Guía completa sobre cómo utilizar Déjà Dup en Ubuntu para realizar copias de seguridad del sistema.",
      slug: "deja-dup-tutorial",
      date: "2026-03-05",
      category: "Tutoriales",
    },
    {
      id: 4,
      title: "Guía Completa de Particionamiento de Discos",
      excerpt: "Aprende paso a paso cómo crear, modificar y administrar particiones en tus discos duros.",
      slug: "particionamiento-discos",
      date: "2026-03-01",
      category: "Guías",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
      {/* Header */}
      <section className="bg-blue-600 dark:bg-blue-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Artículos</h1>
          <p className="text-blue-100">
            Todos nuestros tutoriales, guías y análisis
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {article.category}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {article.title}
                    </h2>
                  </div>
                  <time className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    {new Date(article.date).toLocaleDateString("es-ES", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                  {article.excerpt}
                </p>
                <Link
                  href={`/articles/${article.slug}`}
                  className="inline-block text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  Leer artículo completo →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
