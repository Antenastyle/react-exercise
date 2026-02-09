import { useState } from "react";

function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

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
    </div>
  );
}

export default App;
