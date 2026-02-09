import { useState } from "react";
import Result from "./components/Result.jsx";

function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [operation, setOperation] = useState(null);

  const getButtonClass = (op) =>
    operation === op ? "btn btn-primary me-2" : "btn btn-secondary me-2";

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Calculator</h1>

      <div className="row mb-3">
        <div className="col">
          <label className="form-label">A</label>
          <input
            type="number"
            className="form-control"
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
          />
        </div>

        <div className="col">
          <label className="form-label">B</label>
          <input
            type="number"
            className="form-control"
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="mb-3 d-flex justify-content-center">
        <button className={getButtonClass("+")} onClick={() => setOperation("+")}>+</button>
        <button className={getButtonClass("-")} onClick={() => setOperation("-")}>−</button>
        <button className={getButtonClass("×")} onClick={() => setOperation("×")}>×</button>
        <button className={getButtonClass("÷")} onClick={() => setOperation("÷")}>÷</button>
      </div>

      {operation && <Result a={a} b={b} operation={operation} />}

    </div>
  );
}

export default App;
