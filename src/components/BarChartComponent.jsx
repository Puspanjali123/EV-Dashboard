import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const BarChartComponent = ({ data }) => {
  const chartData = Object.values(
    data.reduce((acc, d) => {
      if (!acc[d.make]) acc[d.make] = { make: d.make, total: 0, count: 0 };
      acc[d.make].total += d.range;
      acc[d.make].count += 1;
      return acc;
    }, {})
  ).map((d) => ({ make: d.make, avgRange: d.total / d.count }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h2 className="text-lg font-bold mb-2 text-blue-800">
        Average Range by Make
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="make"
            className="font-semibold text-gray-600 text-xs"
          />
          <YAxis className="font-semibold text-gray-600 text-sm" />
          <Tooltip />
          <Bar dataKey="avgRange" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartComponent;
