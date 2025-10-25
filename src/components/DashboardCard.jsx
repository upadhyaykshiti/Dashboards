export default function DashboardCard({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-3 text-gray-700">{title}</h3>}
      {children}
    </div>
  );
}
