import Link from 'next/link';

export default function Home() {
  const dashboards = ['admin','ecommerce','finance','fitness','project'];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-8">
      <h1 className="text-4xl font-bold">Dashboard Showcase</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {dashboards.map(d => (
          <Link key={d} href={`/${d}`} className="px-6 py-4 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md hover:scale-105 transition-transform capitalize">
            {d} dashboard
          </Link>
        ))}
      </div>
    </div>
  );
}
