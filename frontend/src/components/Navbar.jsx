export default function Navbar() {
  return (
    <div className="w-full bg-white shadow-soft px-6 py-4 flex justify-between items-center">

      <h1 className="text-xl font-bold text-primary">
        🧠 EpiMind AI
      </h1>

      <div className="flex gap-4 items-center">
        <span className="text-gray-500">India</span>
        <button className="bg-primary text-white px-4 py-2 rounded-xl hover:scale-105 transition">
          Predict
        </button>
      </div>

    </div>
  );
}