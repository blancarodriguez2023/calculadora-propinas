import TipCalculator from "./components/TipCalculator";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] p-6">
      <div className="bg-[var(--card)] shadow-lg rounded-2xl p-8 border border-pink-100 w-[360px]">
        <TipCalculator />
      </div>
    </div>
  );
}

export default App;
