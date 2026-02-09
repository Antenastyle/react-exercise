function Result({ a, b, operation }) {
  let result = null;

  if (operation === "+") result = a + b;
  if (operation === "-") result = a - b;
  if (operation === "×") result = a * b;
  if (operation === "÷") result = b !== 0 ? a / b : "Error";

  return (
    <div className="alert alert-info mt-4">
      Result: {result}
    </div>
  );
}

export default Result;
