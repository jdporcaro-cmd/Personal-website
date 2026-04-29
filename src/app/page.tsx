import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto py-20 px-4">
      <section className="max-w-3xl mx-auto text-center mb-24">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          Hi, I&apos;m Joel
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          Welcome to my digital space. I&apos;m passionate about capturing moments, understanding data (especially coffee), and automating the mundane.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/photography" className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
            View Photography
          </Link>
          <Link href="/automation" className="px-6 py-3 border border-gray-300 dark:border-gray-700 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
            See Automations
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/photography" className="group block p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors">Photography 📸</h2>
          <p className="text-gray-500">A visual journal of my favorite captures from around the world.</p>
        </Link>

        <Link href="/coffee" className="group block p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-amber-600 dark:hover:border-amber-600 hover:shadow-lg transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 group-hover:text-amber-600 transition-colors">Coffee Vis ☕</h2>
          <p className="text-gray-500">Exploring the metrics and patterns behind the perfect cup of coffee.</p>
        </Link>

        <Link href="/automation" className="group block p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-lg transition-all duration-300">
          <h2 className="text-2xl font-bold mb-3 group-hover:text-emerald-500 transition-colors">Automation ⚡</h2>
          <p className="text-gray-500">Scripts, bots, and tools designed to streamline daily workflows.</p>
        </Link>
      </section>
    </div>
  );
}
