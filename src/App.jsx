import { useEffect, useState } from "react";
import { loadCSV } from "./utils/loadData";
import LineChartComponent from "./components/LineChartComponent";
import BarChartComponent from "./components/BarChartComponent";
import PieChartComponent from "./components/PieChartComponent";
import DataTable from "./components/DataTable";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadCSV("/data.csv").then((csvData) => {
      const cleaned = csvData
        .map((d) => {
          const year = d["Model Year"] ? parseInt(d["Model Year"], 10) : null;
          const range = d["Electric Range"]
            ? parseInt(d["Electric Range"], 10)
            : null;
          const make = d["Make"] || "Unknown";
          const model = d["Model"] || "Unknown";
          return {
            year,
            range,
            make,
            model,
            city: d.City,
            state: d.State,
          };
        })
        .filter((d) => d.year && d.range);
      setData(cleaned);
    });
  }, []);

  if (data.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading data...
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">📊 EV Dashboard</h1>

      <div className="grid grid-cols-5 gap-6 m-6">
        <div className="col-span-2">
          <PieChartComponent data={data} />
        </div>
        <div className="col-span-3">
          <BarChartComponent data={data} />
        </div>

        <div className="col-span-3">
          <DataTable data={data} />
        </div>
        <div className="col-span-2">
          <LineChartComponent data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
