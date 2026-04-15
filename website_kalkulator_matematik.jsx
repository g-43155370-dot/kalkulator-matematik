import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MathCalculatorApp() {
  const [shape, setShape] = useState("rectangle");
  const [values, setValues] = useState({ a: "", b: "", c: "" });
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const calculate = () => {
    const a = parseFloat(values.a);
    const b = parseFloat(values.b);
    const c = parseFloat(values.c);

    let res = "";

    switch (shape) {
      case "rectangle":
        res = `Perimeter: ${2 * (a + b)} | Area: ${a * b}`;
        break;
      case "triangle":
        res = `Perimeter: ${a + b + c}`;
        break;
      case "circle":
        res = `Area: ${(Math.PI * a * a).toFixed(2)}`;
        break;
      case "cube":
        res = `Volume: ${a ** 3}`;
        break;
      default:
        res = "Sila pilih bentuk";
    }

    setResult(res);
  };

  return (
    <div className="p-6 grid gap-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-center">Kalkulator Matematik</h1>

      <Card className="p-4">
        <CardContent className="grid gap-3">
          <select
            className="p-2 border rounded"
            value={shape}
            onChange={(e) => setShape(e.target.value)}
          >
            <option value="rectangle">Segi Empat Tepat</option>
            <option value="triangle">Segi Tiga</option>
            <option value="circle">Bulatan</option>
            <option value="cube">Kubus</option>
          </select>

          <input
            type="number"
            name="a"
            placeholder="Nilai a"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          <input
            type="number"
            name="b"
            placeholder="Nilai b"
            className="p-2 border rounded"
            onChange={handleChange}
          />

          {shape === "triangle" && (
            <input
              type="number"
              name="c"
              placeholder="Nilai c"
              className="p-2 border rounded"
              onChange={handleChange}
            />
          )}

          <Button onClick={calculate}>Kira</Button>

          {result && (
            <div className="p-3 bg-gray-100 rounded text-center">
              {result}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
