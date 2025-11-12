import { useState } from "react";

const TipCalculator = () => {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState<number | null>(null);

  const billNumber = Number(bill.toString().replace(",", ".")) || 0;
  const tipAmount = tipPercent ? +(billNumber * tipPercent / 100).toFixed(2) : 0;
  const totalAmount = +(billNumber + tipAmount).toFixed(2);

  const handleTipClick = (p: number) => setTipPercent(p);
  const handleReset = () => { setBill(""); setTipPercent(null); };

  return (
    <div className="w-[320px] mx-auto">

      <h1 className="text-xl sm:text-2xl font-bold text-center mb-4 text-[var(--text)]">💕 Calculadora de Propinas</h1>

      <label className="block text-gray-700 font-medium mb-1">Total de la cuenta</label>
      <input
        type="number"
        inputMode="decimal"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        placeholder="Ej: 450.00"
        className="w-full p-3 mb-4 rounded-lg border border-gray-200 bg-white text-lg placeholder-gray-400 focus:ring-2 focus:ring-pink-200 focus:outline-none appearance-none"
      />

      <p className="text-gray-700 font-medium mb-2">Selecciona la propina</p>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[10, 15, 20].map((percent) => (
          <button
            key={percent}
            onClick={() => handleTipClick(percent)}
            className={`py-2 rounded-lg font-semibold transition text-sm ${
              tipPercent === percent ? "bg-pink-400 text-white shadow" : "bg-pink-100 text-pink-800 hover:bg-pink-200"
            }`}
          >
            {percent}%
          </button>
        ))}
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4 text-center">
        <p className="text-gray-600">Propina: <span className="font-bold text-pink-500">L. {tipAmount.toFixed(2)}</span></p>
        <p className="text-gray-600 mt-2">Total a pagar: <span className="font-bold text-green-600">L. {totalAmount.toFixed(2)}</span></p>
      </div>

      <button onClick={handleReset} className="w-full py-2 rounded-lg bg-pink-400 text-white font-semibold hover:bg-pink-500">Limpiar</button>
    </div>
  );
};

export default TipCalculator;
