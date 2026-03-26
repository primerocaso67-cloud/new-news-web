import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="bg-blue-600 dark:bg-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold hover:text-blue-200">
            📰 Tech News
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-200 transition">
              Inicio
            </Link>
            <Link href="/articles" className="hover:text-blue-200 transition">
              Artículos
            </Link>
            <Link href="/contact" className="hover:text-blue-200 transition">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
