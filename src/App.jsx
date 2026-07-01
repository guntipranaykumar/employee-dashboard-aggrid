import { useState } from "react";
import { employeeData } from "./data/employees";
import { columnDefs } from "./grid/columnDefs";
import GridTable from "./components/GridTable";

export default function App() {
  const [data] = useState(employeeData);

  return (
    <div className="app">
      <h1>Employee Dashboard</h1>
      <GridTable rowData={data} columnDefs={columnDefs} />
    </div>
  );
}