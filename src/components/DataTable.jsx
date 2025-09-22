import { useState } from "react";

const DataTable = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  return (
    <div className="bg-white p-4 rounded-2xl shadow overflow-x-auto">
      <h2 className="text-lg font-bold mb-2 text-blue-800">Raw Data</h2>
      <table className="min-w-full  ">
        <thead className="border rounded-2xl font-semibold text-gray-800">
          <tr className="bg-gray-100">
            <th className="px-4 py-2 ">Year</th>
            <th className="px-4 py-2 ">Make</th>
            <th className="px-4 py-2">Model</th>
            <th className="px-4 py-2 ">Range</th>
            <th className="px-4 py-2 ">City</th>
            <th className="px-4 py-2 ">State</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-gray-50 text-center text-gray-500 font-medium"
            >
              <td className="px-4 py-2 border">{row.year}</td>
              <td className="px-4 py-2 border">{row.make}</td>
              <td className="px-4 py-2 border">{row.model}</td>
              <td className="px-4 py-2 border">{row.range}</td>
              <td className="px-4 py-2 border">{row.city}</td>
              <td className="px-4 py-2 border">{row.state}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 font-semibold text-sm"
        >
          Previous
        </button>

        <span className="text-sm text-gray-600 font-semibold">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 font-semibold text-sm"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
