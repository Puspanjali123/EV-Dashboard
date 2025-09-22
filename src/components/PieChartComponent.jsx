import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const PieChartComponent = ({ data }) => {
  const chartData = Object.values(
    data.reduce((acc, d) => {
      if (!acc[d.make]) acc[d.make] = { make: d.make, count: 0 };
      acc[d.make].count += 1;
      return acc;
    }, {})
  );

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h2 className="text-lg font-bold mb-2 text-blue-800">
        Vehicle Distribution by Make
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="make"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartComponent;
