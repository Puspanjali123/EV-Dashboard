import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const LineChartComponent = ({ data }) => {
  const chartData = Object.values(
    data.reduce((acc, d) => {
      if (!acc[d.year]) acc[d.year] = { year: d.year, total: 0, count: 0 };
      acc[d.year].total += d.range;
      acc[d.year].count += 1;
      return acc;
    }, {})
  ).map((d) => ({ year: d.year, avgRange: d.total / d.count }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h2 className="text-lg font-bold mb-2 text-blue-800">
        Average Electric Range by Year
      </h2>
      <ResponsiveContainer width="100%" height={500}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis className="font-semibold text-gray-600 text-sm" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="avgRange"
            stroke="#3b82f6"
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartComponent;
