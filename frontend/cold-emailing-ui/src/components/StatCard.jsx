export default function StatCard({ title, value, color }) {
  return (
    <div className="bg-white rounded shadow p-5 border-l-4" style={{ borderColor: color }}>
      <h4 className="text-gray-500 text-sm">{title}</h4>
      <p className="text-2xl font-bold mt-1" style={{ color }}>
        {value}
      </p>
    </div>
  );
}
